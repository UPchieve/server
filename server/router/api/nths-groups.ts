import { NextFunction, Request, Response, Router } from 'express'
import { extractUser } from '../extract-user'
import { resError } from '../res-error'
import * as NTHSGroupsService from '../../services/NTHSGroupsService'
import * as NTHSChecklistProgressService from '../../services/NTHSChecklistProgressService'
import * as NTHSRenewalService from '../../services/NTHSRenewalService'
import type {
  NTHSChapterImpactResponse,
  NTHSChapterRosterResponse,
  NTHSHomeContent,
  NTHSResources,
  NTHSActionsAndGroupActionsResponse,
  NTHSCreateActionResponse,
  NTHSGroupMembersResponse,
  NTHSGroupPublicResponse,
  NTHSGroupsResponse,
  NTHSNewGroupResponse,
  NTHSSchoolAffiliationResponse,
  NTHSRenewalAcceptResponse,
} from '@upchieve/api-contracts/nths-groups'
import {
  getNthsHomeContent,
  getNthsResources,
} from '../../services/NTHSHomeContentService'
import {
  InputError,
  CaughtError,
  NotAuthenticatedError,
  NTHSGroupNameTakenError,
  RepoCreateError,
  RepoUpdateError,
} from '../../models/Errors'
import logger from '../../logger'
import {
  toNTHSActionPublic,
  toNTHSAdvisorPublic,
  toNTHSGroupActionPublic,
  toNTHSGroupMemberWithRolePublic,
  toNTHSGroupPublic,
  toNTHSGroupWithMemberInfoPublic,
  toNTHSGroupWithRenewalPublic,
  toNTHSChapterImpactPublic,
  toNTHSChapterRosterPublic,
} from '../../contracts/nths.mappers'
import type {
  NTHSActionName,
  NTHSChapterPeriodStarts,
  NTHSChapterRange,
  NTHSGroupRoleName,
} from '../../models/NTHSGroups'
import { asDate, asObject, asUuid, isUuid } from '../../utils/type-utils'
import { ONE_DAY_ELAPSED_MILLISECONDS } from '../../constants/time'
import { toNTHSChecklistPublic } from '../../contracts/nths-checklist.mappers'
import { isNTHSChecklistItemStatus } from '../../models/NTHSChecklistProgress'
import type {
  NTHSChecklistResponse,
  UpdateNTHSChecklistItemProgressRequest,
  UpdateNTHSChecklistItemProgressResponse,
} from '@upchieve/api-contracts/nths-checklist'
import type {
  NTHSAcceptanceReason,
  RenewalCommitments,
} from '../../services/NTHSRenewalService'

function requireActiveGroupMember(role?: NTHSGroupRoleName) {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (req.user && req.user.id && isUuid(req.params.groupId)) {
      const groupMember = await NTHSGroupsService.getActiveGroupMember(
        req.user.id,
        req.params.groupId
      )
      if (groupMember && (!role || groupMember.roleName === role)) {
        res.locals.groupMember = groupMember
        return next()
      }
    }
    return res.status(403).json({ err: 'Unauthorized' })
  }
}

const isActiveGroupMember = requireActiveGroupMember()
const isActiveGroupAdmin = requireActiveGroupMember('admin')

function requesterIsGroupAdmin(res: Response): boolean {
  return res.locals.groupMember?.roleName === 'admin'
}

// Must run after isActiveGroupMember, which sets res.locals.groupMember and
// has already checked req.user.id.
async function requireClearedToViewMemberInfo(
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (
    await NTHSGroupsService.isClearedToViewChapterMemberInfo(
      extractUser(req).id,
      requesterIsGroupAdmin(res)
    )
  ) {
    return next()
  }
  return res.status(403).json({ err: 'Unauthorized' })
}

// This lists out the subset of actions that a group admin is allowed
// to take via the `/actions` endpoint so that we can guard other actions
// that are intended to be set via other endpoints
export const GROUP_ADMIN_ACTIONS: ReadonlySet<string> = new Set<NTHSActionName>(
  [
    'NAMED YOUR TEAM',
    'REVIEWED RESOURCES',
    'ATTENDED ORIENTATION',
    'RECRUITMENT SPRINT',
    'MARKED SCHOOL AFFILIATION IN PROGRESS',
    'OPTED OUT',
  ]
)

// The other GROUP_ADMIN_ACTIONS drive school-affiliation status, and
// nths_group_actions doubles as that status's history log.
export const GROUP_ADMIN_REMOVABLE_ACTIONS: ReadonlySet<string> =
  new Set<NTHSActionName>([
    'NAMED YOUR TEAM',
    'REVIEWED RESOURCES',
    'ATTENDED ORIENTATION',
    'RECRUITMENT SPRINT',
  ])

// The oldest start the app sends is the 1st of the month (at most 31 days
// back); 62 days leaves room for a slow device clock while still refusing
// arbitrary history.
const PERIOD_START_MAX_AGE_DAYS = 62
const PERIOD_START_MAX_AGE_MS =
  PERIOD_START_MAX_AGE_DAYS * ONE_DAY_ELAPSED_MILLISECONDS
// Browser clocks can run a few minutes fast; clamp a start just ahead of
// server time instead of rejecting it.
const CLOCK_SKEW_TOLERANCE_MS = 5 * 60 * 1000
const CHAPTER_NAME_MAX_LENGTH = 64

function asPeriodStart(
  value: unknown,
  name: string,
  now: Date
): Date | undefined {
  if (value === undefined) return
  const startsAt = asDate(value, name)
  if (startsAt.getTime() - now.getTime() > CLOCK_SKEW_TOLERANCE_MS)
    throw new InputError(`${name} is ahead of server time`)
  if (now.getTime() - startsAt.getTime() > PERIOD_START_MAX_AGE_MS)
    throw new InputError(
      `${name} must be within the last ${PERIOD_START_MAX_AGE_DAYS} days`
    )
  return startsAt > now ? now : startsAt
}

function asRange(
  startValue: unknown,
  endValue: unknown,
  now: Date
): NTHSChapterRange | undefined {
  if (startValue === undefined && endValue === undefined) return
  const startsAt = asDate(startValue, 'rangeStartsAt')
  const endsAt = asDate(endValue, 'rangeEndsAt')
  const clampedEndsAt = endsAt > now ? now : endsAt
  if (startsAt >= clampedEndsAt) {
    throw new InputError('rangeStartsAt must be before rangeEndsAt')
  }
  return { startsAt, endsAt: clampedEndsAt }
}

function asCommitments(value: unknown): RenewalCommitments | undefined {
  if (value == null) return
  const commitments = asObject(value, 'commitments')
  for (const [key, agreed] of Object.entries(commitments)) {
    if (typeof agreed !== 'boolean') {
      throw new InputError(`commitments.${key} must be a boolean`)
    }
  }
  return commitments as RenewalCommitments
}

function commitmentsFrom(body: unknown): RenewalCommitments | undefined {
  return asCommitments(
    (body as Record<string, unknown> | undefined)?.commitments
  )
}

function acceptanceReasonFrom(body: unknown): NTHSAcceptanceReason {
  const reason = (body as Record<string, unknown> | undefined)?.reason
  if (reason === undefined) return 'renewal'
  if (reason === 'renewal' || reason === 'step-up') return reason
  throw new InputError('reason must be renewal or step-up')
}

export function routeNTHSGroups(router: Router): void {
  router.post(
    '/nths-groups/invite/student',
    async (req: Request, res: Response) => {
      try {
        if (
          typeof req.body.inviteCode !== 'string' ||
          !req.body.inviteCode.trim()
        ) {
          throw new InputError('An invite code is required.')
        }
        if (
          req.body.secondaryEmail !== undefined &&
          typeof req.body.secondaryEmail !== 'string'
        ) {
          throw new InputError('Please enter a valid secondary email address.')
        }
        const groups = await NTHSGroupsService.joinStudentByInvite(
          extractUser(req).id,
          req.body.inviteCode.trim().toUpperCase(),
          req.body.secondaryEmail
        )
        res.json({ groups: groups.map(toNTHSGroupWithMemberInfoPublic) })
      } catch (err) {
        if (err instanceof CaughtError && err.httpStatus < 500) {
          resError(res, err)
        } else {
          logger.error('Failed to join NTHS as a student', { err })
          res
            .status(500)
            .json({ err: 'Something went wrong. Please try again.' })
        }
      }
    }
  )

  router.post(
    '/nths-groups/at-large/member',
    async (req: Request, res: Response<void>) => {
      try {
        const user = extractUser(req)
        await NTHSGroupsService.addAtLargeMember(user.id)
        return res.sendStatus(201)
      } catch (err) {
        resError(res, err)
      }
    }
  )

  router
    .route('/nths-groups')
    .get(async (req: Request, res: Response<NTHSGroupsResponse>) => {
      try {
        const user = extractUser(req)
        const groups = await NTHSGroupsService.getGroups(user.id)
        const [candidateApplicationStatus, approvalExpiresAt] =
          groups.length === 0
            ? await Promise.all([
                NTHSGroupsService.getLatestCandidateApplicationStatus(user.id),
                NTHSGroupsService.getApprovalExpiresAt(user.id),
              ])
            : [undefined, undefined]
        const renewals =
          groups.length === 0
            ? []
            : await NTHSRenewalService.getRenewalsForViewer(
                user.id,
                groups,
                new Date()
              )
        res.json({
          groups: groups.map((group, i) =>
            toNTHSGroupWithRenewalPublic(group, renewals[i])
          ),
          candidateApplicationStatus,
          approvalExpiresAt: approvalExpiresAt?.toISOString() ?? null,
        })
      } catch (error) {
        resError(res, error)
      }
    })

  router
    .route('/nths-groups/:groupId/renewal/accept')
    .post(
      isActiveGroupMember,
      async (req: Request, res: Response<NTHSRenewalAcceptResponse>) => {
        try {
          const { renewal, outcome, groupActions } =
            await NTHSRenewalService.acceptPresidency(
              extractUser(req).id,
              req.params.groupId,
              {
                reason: acceptanceReasonFrom(req.body),
                commitments: commitmentsFrom(req.body),
              },
              new Date()
            )
          res.json({
            renewal,
            outcome,
            groupActions: groupActions.map(toNTHSGroupActionPublic),
          })
        } catch (err) {
          resError(res, err)
        }
      }
    )

  router
    .route('/nths-groups/:groupId/members')
    .get(
      isActiveGroupMember,
      requireClearedToViewMemberInfo,
      async (req: Request, res: Response<NTHSGroupMembersResponse>) => {
        try {
          // Only admins get closed accounts, since they need the row to
          // remove the member.
          const members = await NTHSGroupsService.getGroupMembers(
            req.params.groupId,
            undefined,
            { excludeClosedAccounts: !requesterIsGroupAdmin(res) }
          )
          return res.json({
            members: members.map(toNTHSGroupMemberWithRolePublic),
          })
        } catch (err) {
          resError(res, err)
        }
      }
    )

  router
    .route('/nths-groups/:groupId/checklist')
    .get(
      isActiveGroupAdmin,
      async (req: Request, res: Response<NTHSChecklistResponse>) => {
        try {
          const { checklist, progress, groupCreatedAt } =
            await NTHSChecklistProgressService.getChecklistWithProgress(
              req.params.groupId,
              extractUser(req).id
            )
          return res.json({
            checklist: toNTHSChecklistPublic(
              checklist,
              progress,
              groupCreatedAt
            ),
          })
        } catch (err) {
          resError(res, err)
        }
      }
    )

  router
    .route('/nths-groups/:groupId/checklist/:itemKey')
    .put(
      isActiveGroupAdmin,
      async (
        req: Request,
        res: Response<UpdateNTHSChecklistItemProgressResponse>
      ) => {
        try {
          const { status } = (req.body ??
            {}) as Partial<UpdateNTHSChecklistItemProgressRequest>
          if (!status || !isNTHSChecklistItemStatus(status))
            throw new InputError(
              'status must be complete, incomplete, or skipped'
            )

          const progress =
            await NTHSChecklistProgressService.updateChecklistItemProgress({
              nthsGroupId: req.params.groupId,
              itemKey: req.params.itemKey,
              status,
              updatedByUserId: extractUser(req).id,
            })
          return res.json({
            itemKey: progress.itemKey,
            status: progress.status,
          })
        } catch (err) {
          resError(res, err)
        }
      }
    )

  router
    .route('/nths-groups/:groupId/members/:memberId')
    .put(isActiveGroupAdmin, async (req: Request, res: Response<void>) => {
      try {
        const memberId = asUuid(req.params.memberId, 'memberId')
        await NTHSGroupsService.updateGroupMember(
          memberId,
          req.params.groupId,
          NTHSGroupsService.asGroupMemberUpdate(req.body)
        )
        return res.sendStatus(204)
      } catch (err) {
        resError(res, err)
      }
    })

  router
    .route('/nths-groups/:groupId/leave')
    // This route is similar to the above, but is for a member removing **themselves** from a group
    // whereas the above is a group admin action to update other members' settings.
    .delete(async (req: Request, res: Response<void>) => {
      try {
        const userId = req.user?.id
        if (!userId) throw new NotAuthenticatedError()
        const groupId = asUuid(req.params.groupId, 'groupId')
        await NTHSGroupsService.leaveGroup(userId, groupId)
        return res.sendStatus(204)
      } catch (err) {
        resError(res, err)
      }
    })

  router
    .route('/nths-groups/new')
    .post(async (req: Request, res: Response<NTHSNewGroupResponse>) => {
      try {
        const user = extractUser(req)
        const suppliedName = req.body?.name
        let name: string | undefined
        if (suppliedName !== undefined) {
          name = typeof suppliedName === 'string' ? suppliedName.trim() : ''
          if (!name) throw new InputError('Chapter name is required')
          if (name.length > CHAPTER_NAME_MAX_LENGTH) {
            throw new InputError(
              `Chapter names can be up to ${CHAPTER_NAME_MAX_LENGTH} characters`
            )
          }
        }
        const group =
          name === undefined
            ? await NTHSGroupsService.foundGroup(user.id)
            : await NTHSGroupsService.foundGroup(user.id, name)
        res.json({ group: toNTHSGroupWithMemberInfoPublic(group) })
      } catch (error) {
        if (
          error instanceof RepoCreateError &&
          error.message.includes('unique_name')
        ) {
          return resError(
            res,
            new NTHSGroupNameTakenError('That team name is already taken.')
          )
        }
        resError(res, error)
      }
    })
  router
    .route('/nths-groups/:groupId')
    .put(
      isActiveGroupAdmin,
      async (req, res: Response<NTHSGroupPublicResponse>) => {
        try {
          const name =
            typeof req.body.name === 'string' ? req.body.name.trim() : ''
          if (!name) {
            throw new InputError('Chapter name is required')
          }
          if (name.length > CHAPTER_NAME_MAX_LENGTH) {
            throw new InputError(
              `Chapter names can be up to ${CHAPTER_NAME_MAX_LENGTH} characters`
            )
          }
          const group = await NTHSGroupsService.updateGroupName(
            req.params.groupId,
            name
          )
          res.json({ group: toNTHSGroupPublic(group) })
        } catch (error) {
          if (
            error instanceof RepoUpdateError &&
            error.message.includes('unique_name')
          ) {
            return resError(
              res,
              new NTHSGroupNameTakenError(
                `Team name must be unique: ${req.body.name} is already taken`
              )
            )
          }
          resError(res, error)
        }
      }
    )

  router
    .route('/nths-groups/:groupId/actions')
    .post(
      isActiveGroupAdmin,
      async (req: Request, res: Response<NTHSCreateActionResponse>) => {
        try {
          const groupId = req.params.groupId
          const action = req.body.action
          if (!GROUP_ADMIN_ACTIONS.has(action))
            throw new InputError(
              `${action} is not an action a chapter can take`
            )
          const created = await NTHSGroupsService.createAction(groupId, action)
          res.json({
            groupId,
            action: toNTHSGroupActionPublic(created.action),
            schoolAffiliationStatus: created.schoolAffiliationStatus,
          })
        } catch (err) {
          resError(res, err)
        }
      }
    )

  router
    .route('/nths-groups/:groupId/actions/:actionName')
    .delete(isActiveGroupAdmin, async (req: Request, res: Response<void>) => {
      try {
        const groupId = req.params.groupId
        const action = req.params.actionName
        if (!GROUP_ADMIN_REMOVABLE_ACTIONS.has(action))
          throw new InputError(`${action} is not an action a chapter can unset`)
        await NTHSGroupsService.deleteAction(groupId, action as NTHSActionName)
        return res.sendStatus(204)
      } catch (err) {
        resError(res, err)
      }
    })

  router
    .route('/nths-groups/:groupId/actions')
    .get(
      isActiveGroupMember,
      async (
        req: Request,
        res: Response<NTHSActionsAndGroupActionsResponse>
      ) => {
        try {
          const groupId = req.params.groupId
          const groupActions =
            await NTHSGroupsService.getActionsForGroup(groupId)
          const actions = await NTHSGroupsService.getActions()
          res.json({
            groupId,
            actions: actions.map(toNTHSActionPublic),
            groupActions: groupActions.map(toNTHSGroupActionPublic),
          })
        } catch (err) {
          resError(res, err)
        }
      }
    )

  router
    .route('/nths-groups/:groupId/impact')
    .get(
      isActiveGroupMember,
      requireClearedToViewMemberInfo,
      async (req: Request, res: Response<NTHSChapterImpactResponse>) => {
        try {
          const impact = await NTHSGroupsService.getChapterImpact(
            req.params.groupId,
            new Date()
          )
          res.json({ impact: toNTHSChapterImpactPublic(impact) })
        } catch (err) {
          resError(res, err)
        }
      }
    )

  router
    .route('/nths-groups/:groupId/home-content')
    .get(
      isActiveGroupMember,
      requireClearedToViewMemberInfo,
      async (req: Request, res: Response<NTHSHomeContent>) => {
        try {
          res.json(await getNthsHomeContent(requesterIsGroupAdmin(res)))
        } catch (err) {
          resError(res, err)
        }
      }
    )

  router
    .route('/nths-groups/:groupId/resources')
    .get(
      isActiveGroupMember,
      requireClearedToViewMemberInfo,
      async (req: Request, res: Response<NTHSResources>) => {
        try {
          res.json(await getNthsResources(requesterIsGroupAdmin(res)))
        } catch (err) {
          resError(res, err)
        }
      }
    )

  router
    .route('/nths-groups/:groupId/roster')
    .get(
      isActiveGroupMember,
      requireClearedToViewMemberInfo,
      async (req: Request, res: Response<NTHSChapterRosterResponse>) => {
        try {
          const now = new Date()
          const periodStarts: Partial<NTHSChapterPeriodStarts> = {
            weekStartsAt: asPeriodStart(
              req.query.weekStartsAt,
              'weekStartsAt',
              now
            ),
            lastTwoWeeksStartsAt: asPeriodStart(
              req.query.lastTwoWeeksStartsAt,
              'lastTwoWeeksStartsAt',
              now
            ),
            monthStartsAt: asPeriodStart(
              req.query.monthStartsAt,
              'monthStartsAt',
              now
            ),
          }
          // Only admins get deleted accounts, since they need the row to
          // remove the member.
          const roster = await NTHSGroupsService.getChapterRoster(
            req.params.groupId,
            now,
            periodStarts,
            {
              includeClosedAccounts: requesterIsGroupAdmin(res),
              range: requesterIsGroupAdmin(res)
                ? asRange(req.query.rangeStartsAt, req.query.rangeEndsAt, now)
                : undefined,
            }
          )
          res.json({ roster: toNTHSChapterRosterPublic(roster) })
        } catch (err) {
          resError(res, err)
        }
      }
    )

  router
    .route('/nths-groups/:groupId/submit-school-affiliation')
    .post(
      isActiveGroupAdmin,
      async (req: Request, res: Response<NTHSSchoolAffiliationResponse>) => {
        try {
          const nthsGroupId = req.params.groupId
          const {
            schoolId,
            firstName,
            lastName,
            email,
            phone,
            phoneExtension,
            title,
          } = req.body
          const result = await NTHSGroupsService.submitSchoolAffiliation({
            nthsGroupId,
            schoolId,
            firstName,
            lastName,
            email,
            phone,
            phoneExtension,
            title,
          })

          res.json({
            groupId: result.groupId,
            NTHSAdvisor: toNTHSAdvisorPublic(result.NTHSAdvisor),
            action: {
              action: toNTHSGroupActionPublic(result.action.action),
              schoolAffiliationStatus: result.action.schoolAffiliationStatus,
            },
          })
        } catch (err) {
          resError(res, err)
        }
      }
    )
}
