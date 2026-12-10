import { Response } from 'express'

export function resSuccess(res: Response): void
export function resSuccess<T extends Record<string, unknown>>(
  res: Response,
  data: T,
  status?: number
): void
export function resSuccess<T extends Record<string, unknown>>(
  res: Response,
  data?: T,
  status?: number
) {
  if (res.writableEnded) {
    return
  }

  if (data) {
    res.status(status ?? 200).json(data)
  } else {
    res.sendStatus(204)
  }
}
