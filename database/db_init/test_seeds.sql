--
-- PostgreSQL database dump
--

\restrict Z2zInuUyMqA0ySaQN4O1JDfhfJmBmZYVoE0WAm1fCkkz9PfCU5EuiBmEJ8nfLd8

-- Dumped from database version 15.17 (Debian 15.17-1.pgdg13+1)
-- Dumped by pg_dump version 15.19 (Homebrew)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: ban_reasons; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.ban_reasons (id, name, created_at, updated_at) FROM stdin;
1	non us signup	2024-08-28 00:28:43.728169+00	2024-08-28 00:28:43.728169+00
2	session reported	2024-08-28 00:28:43.728638+00	2024-08-28 00:28:43.728638+00
3	used banned ip	2024-08-28 00:28:43.728966+00	2024-08-28 00:28:43.728966+00
4	admin	2024-08-28 00:28:43.729273+00	2024-08-28 00:28:43.729273+00
5	banned service provider	2024-08-28 00:28:43.729617+00	2024-08-28 00:28:43.729617+00
6	automated moderation	2024-11-20 21:08:19.510606+00	2024-11-20 21:08:19.510606+00
\.


--
-- Data for Name: signup_sources; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.signup_sources (id, name, created_at, updated_at) FROM stdin;
1	Web search	2024-08-28 00:28:43.730006+00	2024-08-28 00:28:43.730006+00
2	Social media	2024-08-28 00:28:43.730461+00	2024-08-28 00:28:43.730461+00
3	Friend / Classmate	2024-08-28 00:28:43.730772+00	2024-08-28 00:28:43.730772+00
4	School / Teacher	2024-08-28 00:28:43.731071+00	2024-08-28 00:28:43.731071+00
5	Parent / Relative	2024-08-28 00:28:43.73139+00	2024-08-28 00:28:43.73139+00
6	Other	2024-08-28 00:28:43.731742+00	2024-08-28 00:28:43.731742+00
7	Roster	2024-08-28 00:28:44.14509+00	2024-08-28 00:28:44.14509+00
8	TikTok	2025-08-15 17:17:32.077609+00	2025-08-15 17:17:32.077609+00
10	Innerview	2025-11-25 20:11:55.987791+00	2025-11-25 20:11:55.987791+00
11	SchooLinks	2025-11-25 20:11:56.000354+00	2025-11-25 20:11:56.000354+00
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.users (id, verified, email_verified, phone_verified, email, password, password_reset_token, first_name, last_name, deactivated, last_activity_at, referral_code, test_user, banned, ban_reason_id, time_tutored, signup_source_id, created_at, updated_at, phone, sms_consent, mongo_id, other_signup_source, proxy_email, ban_type, preferred_language_code, preferred_language, deleted) FROM stdin;
01919662-8804-8772-ecf7-b08dfa28c6e4	t	f	f	volunteer1@upchieve.org	$2a$10$z.JMHnbX9IubnNZtqI.FOecTPVY1VTU1DJ6AJGIOT/x/OyAtdw3.y	\N	Partner	UPchieve	f	\N	B	f	f	\N	25200000	\N	2024-08-28 00:28:45.444933+00	2024-08-28 00:28:45.444933+00	+12125551212	f	\N	\N	\N	\N	\N	\N	f
01919662-8804-ad82-c517-37eaab0e19c2	t	f	f	volunteer2@upchieve.org	$2a$10$z.JMHnbX9IubnNZtqI.FOecTPVY1VTU1DJ6AJGIOT/x/OyAtdw3.y	\N	Special Reporting	UPchieve	f	\N	C	f	f	\N	25200000	\N	2024-08-28 00:28:45.44726+00	2024-08-28 00:28:45.44726+00	+12125551213	f	\N	\N	\N	\N	\N	\N	f
01919662-8804-9ccc-4601-1e98c09c946b	t	f	f	volunteer3@upchieve.org	$2a$10$z.JMHnbX9IubnNZtqI.FOecTPVY1VTU1DJ6AJGIOT/x/OyAtdw3.y	\N	Open Sign Up	UPchieve	f	\N	D	f	f	\N	25200000	\N	2024-08-28 00:28:45.448816+00	2024-08-28 00:28:45.448816+00	+12125551214	f	\N	\N	\N	\N	\N	\N	f
01919662-8804-29c4-5ff7-cb6803c09fa6	t	f	f	volunteer4@upchieve.org	$2a$10$z.JMHnbX9IubnNZtqI.FOecTPVY1VTU1DJ6AJGIOT/x/OyAtdw3.y	\N	Needs Onboarding	UPchieve	f	\N	E	f	f	\N	0	\N	2024-08-28 00:28:45.450257+00	2024-08-28 00:28:45.450257+00	+12125551215	f	\N	\N	\N	\N	\N	\N	f
01919662-8804-9826-da53-f1b2a1e53205	t	f	f	volunteer5@upchieve.org	$2a$10$z.JMHnbX9IubnNZtqI.FOecTPVY1VTU1DJ6AJGIOT/x/OyAtdw3.y	\N	Needs Approval	UPchieve	f	\N	Z	f	f	\N	0	\N	2024-08-28 00:28:45.451788+00	2024-08-28 00:28:45.451788+00	+12125551216	f	\N	\N	\N	\N	\N	\N	f
01919662-8804-cc87-1ee3-90a35b65414d	t	f	f	volunteer6@upchieve.org	$2a$10$z.JMHnbX9IubnNZtqI.FOecTPVY1VTU1DJ6AJGIOT/x/OyAtdw3.y	\N	Admin	UPchieve	f	\N	Y	f	f	\N	0	\N	2024-08-28 00:28:45.453188+00	2024-08-28 00:28:45.453188+00	+12125551217	f	\N	\N	\N	\N	\N	\N	f
01919662-885c-d39a-1749-5aaf18cf5d3b	t	f	f	student1@upchieve.org	$2a$10$z.JMHnbX9IubnNZtqI.FOecTPVY1VTU1DJ6AJGIOT/x/OyAtdw3.y	\N	Student	UPchieve	f	\N	A	f	f	\N	\N	\N	2024-08-28 00:28:45.532467+00	2024-08-28 00:28:45.532467+00	\N	f	\N	\N	\N	\N	\N	\N	f
01919662-885c-2fca-264b-9558f5b20fe4	t	f	f	student2@upchieve.org	$2a$10$z.JMHnbX9IubnNZtqI.FOecTPVY1VTU1DJ6AJGIOT/x/OyAtdw3.y	\N	Student	UPchieve	f	\N	F	f	f	\N	\N	\N	2024-08-28 00:28:45.533913+00	2024-08-28 00:28:45.533913+00	\N	f	\N	\N	\N	\N	\N	\N	f
01919662-885c-a174-3088-998111f7cc80	t	f	f	student3@upchieve.org	$2a$10$z.JMHnbX9IubnNZtqI.FOecTPVY1VTU1DJ6AJGIOT/x/OyAtdw3.y	\N	Student	UPchieve	f	\N	G	f	f	\N	\N	\N	2024-08-28 00:28:45.535278+00	2024-08-28 00:28:45.535278+00	\N	f	\N	\N	\N	\N	\N	\N	f
0198c4d0-34aa-ef79-20b5-f1c6245c0b7c	t	f	f	teacher1@upchieve.org	$2b$10$yv/XIg.dh3IjCuRKTX8CeekfpkFT/1T5HeVrTPntHpgY6kuj/jeni	\N	NonPartner	UPchieve	f	2025-08-20 00:10:36.035748+00	AZjE0DSq73kgtfHGJFwLfA	f	f	\N	\N	6	2025-08-20 00:10:36.035748+00	2025-08-20 00:10:36.035748+00	\N	f	\N	Internet	\N	\N	\N	\N	f
0198c4d1-f405-a71a-931c-e94965191c0a	t	f	f	teacher2@upchieve.org	$2b$10$ewiDyuDyGHUyBn2lbDH9Y.e/k5JoCuy3LsZmuVgK2b3ao8Cc92uKG	\N	Partner	UPchieve	f	2025-08-20 00:12:30.562089+00	AZjE0fQFpxqTHOlJZRkcCg	f	f	\N	\N	6	2025-08-20 00:12:30.562089+00	2025-08-20 00:12:30.562089+00	\N	f	\N	Internet	\N	\N	\N	\N	f
019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	f	f	f	...@..com	$2b$10$1ot0w3ckNyCCqjB0bigqy.bEpyTZi1avVa3vfeHPLcHHHsFV.qxrS	\N	Test	Test	f	2026-05-29 18:04:10.308+00	AZ48_apObtBhu2te-yrCpw	f	f	\N	\N	\N	2026-05-18 21:28:37.66987+00	2026-05-29 18:04:10.309378+00	\N	f	\N	\N	\N	\N	\N	\N	f
\.


--
-- Data for Name: admin_profiles; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.admin_profiles (user_id, created_at, updated_at) FROM stdin;
01919662-8804-cc87-1ee3-90a35b65414d	2024-08-28 00:28:45.531702+00	2024-08-28 00:28:45.531702+00
\.


--
-- Data for Name: us_states; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.us_states (code, name, created_at, updated_at) FROM stdin;
AL	Alabama	2024-08-28 00:28:43.613142+00	2024-08-28 00:28:43.613142+00
AK	Alaska	2024-08-28 00:28:43.614573+00	2024-08-28 00:28:43.614573+00
AR	Arkansas	2024-08-28 00:28:43.615334+00	2024-08-28 00:28:43.615334+00
AZ	Arizona	2024-08-28 00:28:43.616037+00	2024-08-28 00:28:43.616037+00
CA	California	2024-08-28 00:28:43.616854+00	2024-08-28 00:28:43.616854+00
CO	Colorado	2024-08-28 00:28:43.61736+00	2024-08-28 00:28:43.61736+00
CT	Connecticut	2024-08-28 00:28:43.617733+00	2024-08-28 00:28:43.617733+00
DE	Delaware	2024-08-28 00:28:43.618286+00	2024-08-28 00:28:43.618286+00
DC	District of Columbia	2024-08-28 00:28:43.618724+00	2024-08-28 00:28:43.618724+00
FL	Florida	2024-08-28 00:28:43.619226+00	2024-08-28 00:28:43.619226+00
GA	Georgia	2024-08-28 00:28:43.619623+00	2024-08-28 00:28:43.619623+00
HI	Hawaii	2024-08-28 00:28:43.620134+00	2024-08-28 00:28:43.620134+00
ID	Idaho	2024-08-28 00:28:43.620522+00	2024-08-28 00:28:43.620522+00
IL	Illinois	2024-08-28 00:28:43.620835+00	2024-08-28 00:28:43.620835+00
IN	Indiana	2024-08-28 00:28:43.621217+00	2024-08-28 00:28:43.621217+00
IA	Iowa	2024-08-28 00:28:43.621575+00	2024-08-28 00:28:43.621575+00
KS	Kansas	2024-08-28 00:28:43.621965+00	2024-08-28 00:28:43.621965+00
KY	Kentucky	2024-08-28 00:28:43.622449+00	2024-08-28 00:28:43.622449+00
LA	Louisiana	2024-08-28 00:28:43.62292+00	2024-08-28 00:28:43.62292+00
ME	Maine	2024-08-28 00:28:43.623317+00	2024-08-28 00:28:43.623317+00
MD	Maryland	2024-08-28 00:28:43.623694+00	2024-08-28 00:28:43.623694+00
MA	Massachusetts	2024-08-28 00:28:43.624119+00	2024-08-28 00:28:43.624119+00
MI	Michigan	2024-08-28 00:28:43.62449+00	2024-08-28 00:28:43.62449+00
MN	Minnesota	2024-08-28 00:28:43.624902+00	2024-08-28 00:28:43.624902+00
MS	Mississippi	2024-08-28 00:28:43.625303+00	2024-08-28 00:28:43.625303+00
MO	Missouri	2024-08-28 00:28:43.625715+00	2024-08-28 00:28:43.625715+00
MT	Montana	2024-08-28 00:28:43.626034+00	2024-08-28 00:28:43.626034+00
NE	Nebraska	2024-08-28 00:28:43.626348+00	2024-08-28 00:28:43.626348+00
NV	Nevada	2024-08-28 00:28:43.626711+00	2024-08-28 00:28:43.626711+00
NH	New Hampshire	2024-08-28 00:28:43.627052+00	2024-08-28 00:28:43.627052+00
NJ	New Jersey	2024-08-28 00:28:43.627372+00	2024-08-28 00:28:43.627372+00
NM	New Mexico	2024-08-28 00:28:43.627684+00	2024-08-28 00:28:43.627684+00
NY	New York	2024-08-28 00:28:43.628001+00	2024-08-28 00:28:43.628001+00
NC	North Carolina	2024-08-28 00:28:43.628348+00	2024-08-28 00:28:43.628348+00
ND	North Dakota	2024-08-28 00:28:43.628673+00	2024-08-28 00:28:43.628673+00
OH	Ohio	2024-08-28 00:28:43.628984+00	2024-08-28 00:28:43.628984+00
OK	Oklahoma	2024-08-28 00:28:43.629337+00	2024-08-28 00:28:43.629337+00
OR	Oregon	2024-08-28 00:28:43.629643+00	2024-08-28 00:28:43.629643+00
PA	Pennsylvania	2024-08-28 00:28:43.629972+00	2024-08-28 00:28:43.629972+00
RI	Rhode Island	2024-08-28 00:28:43.630294+00	2024-08-28 00:28:43.630294+00
SC	South Carolina	2024-08-28 00:28:43.63059+00	2024-08-28 00:28:43.63059+00
SD	South Dakota	2024-08-28 00:28:43.630919+00	2024-08-28 00:28:43.630919+00
TN	Tennessee	2024-08-28 00:28:43.631247+00	2024-08-28 00:28:43.631247+00
TX	Texas	2024-08-28 00:28:43.631574+00	2024-08-28 00:28:43.631574+00
UT	Utah	2024-08-28 00:28:43.631899+00	2024-08-28 00:28:43.631899+00
VT	Vermont	2024-08-28 00:28:43.632204+00	2024-08-28 00:28:43.632204+00
VA	Virginia	2024-08-28 00:28:43.63252+00	2024-08-28 00:28:43.63252+00
WA	Washington	2024-08-28 00:28:43.632817+00	2024-08-28 00:28:43.632817+00
WV	West Virginia	2024-08-28 00:28:43.633128+00	2024-08-28 00:28:43.633128+00
WI	Wisconsin	2024-08-28 00:28:43.633407+00	2024-08-28 00:28:43.633407+00
WY	Wyoming	2024-08-28 00:28:43.633818+00	2024-08-28 00:28:43.633818+00
PR	Puerto Rico	2024-08-28 00:28:43.634129+00	2024-08-28 00:28:43.634129+00
GU	Guam	2024-08-28 00:28:43.634399+00	2024-08-28 00:28:43.634399+00
VI	Virgin Islands	2024-08-28 00:28:43.634733+00	2024-08-28 00:28:43.634733+00
AS	American Samoa	2024-08-28 00:28:43.635012+00	2024-08-28 00:28:43.635012+00
BI	Bureau of Indian Education	2024-08-28 00:28:43.635337+00	2024-08-28 00:28:43.635337+00
NA	NA	2024-08-28 00:28:43.635663+00	2024-08-28 00:28:43.635663+00
AE	U.S. Armed Forced - Europe	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00
AA	U.S. Armed Forced - Americas	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00
AP	U.S. Armed Forced - Pacific	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00
PW	Palau	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00
FM	Micronesia	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00
MP	Norther Mariana Islands	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00
MH	Marshall Islands	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00
\.


--
-- Data for Name: cities; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.cities (id, name, us_state_code, created_at, updated_at) FROM stdin;
1	Denver	CO	2024-08-28 00:28:45.434291+00	2024-08-28 00:28:45.434291+00
2	Brooklyn	NY	2024-08-28 00:28:45.435033+00	2024-08-28 00:28:45.435033+00
\.


--
-- Data for Name: schools; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.schools (id, name, approved, partner, city_id, created_at, updated_at, mongo_id, legacy_city_name) FROM stdin;
01919662-87fb-9261-542c-58cbced78fc3	Unapproved School	f	f	1	2024-08-28 00:28:45.435468+00	2024-08-28 00:28:45.435468+00	\N	\N
01919662-87fb-76b3-54f8-db306e73e181	Approved School	t	f	1	2024-08-28 00:28:45.436641+00	2024-08-28 00:28:45.436641+00	\N	\N
01919662-87fb-d63d-788d-7417e752f5d0	Approved Partner School	t	t	2	2024-08-28 00:28:45.437064+00	2024-08-28 00:28:45.437064+00	\N	\N
01919662-87fb-6ad2-8227-c1e38adf0907	Another Approved Partner School	t	t	2	2024-08-28 00:28:45.439498+00	2024-08-28 00:28:45.439498+00	\N	\N
\.


--
-- Data for Name: tool_types; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.tool_types (id, name, created_at, updated_at) FROM stdin;
1	whiteboard	2024-08-28 00:28:43.739705+00	2024-08-28 00:28:43.739705+00
2	documenteditor	2024-08-28 00:28:43.740116+00	2024-08-28 00:28:43.740116+00
\.


--
-- Data for Name: topics; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.topics (id, name, icon_link, color, dashboard_order, display_name, created_at, updated_at, training_order) FROM stdin;
1	math	https://cdn.upchieve.org/site-images/topic-icons/math.svg	#E398E4	1	Math	2024-08-28 00:28:43.737968+00	2024-08-28 00:28:44.16707+00	1
2	science	https://cdn.upchieve.org/site-images/topic-icons/science.svg	#9675CE	3	Science	2024-08-28 00:28:43.738456+00	2024-08-28 00:28:44.16707+00	2
3	college	https://cdn.upchieve.org/site-images/topic-icons/college.svg	#F1C026	5	College Counseling	2024-08-28 00:28:43.73881+00	2024-08-28 00:28:44.16707+00	5
5	readingWriting	https://cdn.upchieve.org/site-images/topic-icons/english.svg	#1855D1	2	English	2024-08-28 00:28:43.739385+00	2024-08-28 00:28:44.16707+00	3
6	socialStudies	https://cdn.upchieve.org/site-images/topic-icons/social-studies.svg	#593C33	4	Social Studies	2024-08-28 00:28:44.11297+00	2024-08-28 00:28:44.16707+00	4
4	sat	https://cdn.upchieve.org/site-images/topic-icons/sat.svg	#54DEFD	6	SAT & ACT Prep	2024-08-28 00:28:43.739115+00	2024-08-28 00:28:44.16707+00	6
\.


--
-- Data for Name: subjects; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.subjects (id, name, display_name, display_order, topic_id, tool_type_id, created_at, updated_at, active) FROM stdin;
1	prealgebra	Prealgebra	1	1	1	2024-08-28 00:28:43.74048+00	2024-08-28 00:28:43.74048+00	t
2	algebraOne	Algebra 1	2	1	1	2024-08-28 00:28:43.741071+00	2024-08-28 00:28:43.741071+00	t
3	algebraTwo	Algebra 2	3	1	1	2024-08-28 00:28:43.74146+00	2024-08-28 00:28:43.74146+00	t
4	geometry	Geometry	4	1	1	2024-08-28 00:28:43.741833+00	2024-08-28 00:28:43.741833+00	t
5	trigonometry	Trigonometry	5	1	1	2024-08-28 00:28:43.742186+00	2024-08-28 00:28:43.742186+00	t
6	precalculus	Precalculus	6	1	1	2024-08-28 00:28:43.742548+00	2024-08-28 00:28:43.742548+00	t
7	calculusAB	Calculus AB	7	1	1	2024-08-28 00:28:43.742892+00	2024-08-28 00:28:43.742892+00	t
9	statistics	Statistics	9	1	1	2024-08-28 00:28:43.743537+00	2024-08-28 00:28:43.743537+00	t
10	biology	Biology	1	2	1	2024-08-28 00:28:43.743892+00	2024-08-28 00:28:43.743892+00	t
11	chemistry	Chemistry	2	2	1	2024-08-28 00:28:43.744261+00	2024-08-28 00:28:43.744261+00	t
12	physicsOne	Physics 1	3	2	1	2024-08-28 00:28:43.744612+00	2024-08-28 00:28:43.744612+00	t
14	environmentalScience	Environmental Science	5	2	1	2024-08-28 00:28:43.745257+00	2024-08-28 00:28:43.745257+00	t
15	satMath	SAT Math	1	4	1	2024-08-28 00:28:43.745588+00	2024-08-28 00:28:43.745588+00	t
16	satReading	SAT Reading	2	4	2	2024-08-28 00:28:43.745896+00	2024-08-28 00:28:43.745896+00	t
17	essays	College Essays	2	3	2	2024-08-28 00:28:43.746244+00	2024-08-28 00:28:43.746244+00	t
18	planning	Planning	1	3	2	2024-08-28 00:28:43.746563+00	2024-08-28 00:28:43.746563+00	t
19	applications	Applications	3	3	2	2024-08-28 00:28:43.746955+00	2024-08-28 00:28:43.746955+00	t
21	integratedMathOne	Integrated Math One	9	1	1	2024-08-28 00:28:43.747602+00	2024-08-28 00:28:43.747602+00	t
22	integratedMathTwo	Integrated Math Two	9	1	1	2024-08-28 00:28:43.747905+00	2024-08-28 00:28:43.747905+00	t
23	integratedMathThree	Integrated Math Three	9	1	1	2024-08-28 00:28:43.748224+00	2024-08-28 00:28:43.748224+00	t
24	integratedMathFour	Integrated Math Four	9	1	1	2024-08-28 00:28:43.748545+00	2024-08-28 00:28:43.748545+00	t
26	usHistory	U.S. History	1	6	2	2024-08-28 00:28:44.11297+00	2024-08-28 00:28:44.11297+00	t
25	reading	Reading	1	5	2	2024-08-28 00:28:44.089401+00	2024-08-28 00:28:44.089401+00	t
20	humanitiesEssays	Humanities Essays	1	5	2	2024-08-28 00:28:43.747265+00	2024-08-28 00:28:44.165993+00	t
8	calculusBC	Calculus BC	8	1	1	2024-08-28 00:28:43.743225+00	2024-08-28 00:28:44.165993+00	f
13	physicsTwo	Physics 2	4	2	1	2024-08-28 00:28:43.744915+00	2024-08-28 00:28:44.165993+00	f
27	collegePrep	College Prep	1	3	2	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.165993+00	f
28	collegeList	College List	2	3	2	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.165993+00	f
29	collegeApps	Applications	3	3	2	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.165993+00	f
30	applicationEssays	Application Essays	4	3	2	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.165993+00	f
31	financialAid	Financial Aid	5	3	2	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.165993+00	f
32	essayPlanning	Essay Planning	2	5	2	2024-08-28 00:28:44.157676+00	2024-08-28 00:28:44.165993+00	f
33	essayFeedback	Essay Feedback	3	5	2	2024-08-28 00:28:44.157676+00	2024-08-28 00:28:44.165993+00	f
34	apCalculusAB	AP Calculus AB	13	1	1	2026-07-04 22:18:22.081914+00	2026-07-04 22:18:22.081914+00	t
35	apStatistics	AP Statistics	10	1	1	2026-07-04 22:18:22.081914+00	2026-07-04 22:18:22.081914+00	t
36	apEnvironmentalScience	AP Environmental Science	10	2	1	2026-07-04 22:18:22.081914+00	2026-07-04 22:18:22.081914+00	t
37	apChemistry	AP Chemistry	5	2	1	2026-07-04 22:18:22.081914+00	2026-07-04 22:18:22.081914+00	t
38	worldHistory	World History	4	6	1	2026-07-15 13:51:40.33861+00	2026-07-15 13:51:40.33861+00	t
39	apPhysics1	AP Physics 1	7	2	1	2026-07-15 13:51:40.33861+00	2026-07-15 13:51:40.33861+00	t
40	apusHistory	AP U.S. History	3	6	1	2026-07-15 13:51:40.33861+00	2026-07-15 13:51:40.33861+00	t
41	apWorldHistory	AP World History	5	6	1	2026-07-15 13:51:40.33861+00	2026-07-15 13:51:40.33861+00	t
\.


--
-- Data for Name: teacher_profiles; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.teacher_profiles (user_id, school_id, created_at, updated_at, last_successful_clever_sync) FROM stdin;
0198c4d0-34aa-ef79-20b5-f1c6245c0b7c	01919662-87fb-76b3-54f8-db306e73e181	2025-08-20 00:10:36.035748+00	2025-08-20 00:10:36.035748+00	\N
0198c4d1-f405-a71a-931c-e94965191c0a	01919662-87fb-d63d-788d-7417e752f5d0	2025-08-20 00:12:30.562089+00	2025-08-20 00:12:30.562089+00	\N
\.


--
-- Data for Name: teacher_classes; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.teacher_classes (id, user_id, name, code, active, created_at, updated_at, topic_id, deactivated_on, clever_id) FROM stdin;
0198c4d0-a6ae-994d-68be-e67ed2a99bad	0198c4d0-34aa-ef79-20b5-f1c6245c0b7c	Algebra 1	JZ8BZ9	t	2025-08-20 00:11:05.262219+00	2025-08-20 00:11:05.262219+00	1	\N	\N
0198c4d2-5ba3-f649-221b-0aa81900539b	0198c4d1-f405-a71a-931c-e94965191c0a	Science	7NQ8PJ	t	2025-08-20 00:12:57.122853+00	2025-08-20 00:12:57.122853+00	2	\N	\N
\.


--
-- Data for Name: assignments; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.assignments (id, class_id, description, title, number_of_sessions, min_duration_in_minutes, due_date, start_date, is_required, subject_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: sessions; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.sessions (id, student_id, volunteer_id, subject_id, has_whiteboard_doc, quill_doc, volunteer_joined_at, ended_at, reviewed, to_review, student_banned, time_tutored, created_at, updated_at, mongo_id, shadowbanned, ended_by_user_id, requested_volunteer_id, opened_to_all_at) FROM stdin;
\.


--
-- Data for Name: assistments_data; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.assistments_data (id, problem_id, assignment_id, student_id, session_id, sent, created_at, updated_at, sent_at, mongo_id) FROM stdin;
\.


--
-- Data for Name: sponsor_orgs; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.sponsor_orgs (id, name, created_at, updated_at, key) FROM stdin;
01919662-8800-b331-97c6-6521b0dfd65b	Only Sponsors Schools	2024-08-28 00:28:45.440675+00	2024-08-28 00:28:45.440675+00	onlySponsorsSchools
01919662-8800-4db9-14f5-af9f5905aa03	Only Sponsors Partner Orgs	2024-08-28 00:28:45.441219+00	2024-08-28 00:28:45.441219+00	onlySponsorsPartnerOrgs
01919662-8800-b551-5a07-9021855c490c	Sponsors Both	2024-08-28 00:28:45.441572+00	2024-08-28 00:28:45.441572+00	sponsorsBoth
\.


--
-- Data for Name: student_partner_orgs; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.student_partner_orgs (id, key, name, signup_code, high_school_signup, college_signup, school_signup_required, created_at, updated_at, school_id) FROM stdin;
01919662-87dc-1b9c-e053-326c64a2edbc	college-mentors	College Mentors	MENTORS	t	f	t	2024-08-28 00:28:45.425445+00	2024-08-28 00:28:45.425445+00	\N
01919662-87dc-5f50-e53d-d0a5687d4bfc	community-org	Community Org	COMMUNITY	t	f	f	2024-08-28 00:28:45.427079+00	2024-08-28 00:28:45.427079+00	\N
01919662-87dc-5824-8bf6-e5e408bf6f40	school-helpers	School Helpers	SCHOOLHELPERS	f	f	f	2024-08-28 00:28:45.427843+00	2024-08-28 00:28:45.427843+00	\N
01919662-87dc-9530-b5f1-ccc08f9bd619	college-learners	College Learners	COLLEGELEARNERS	f	t	t	2024-08-28 00:28:45.428559+00	2024-08-28 00:28:45.428559+00	\N
01919662-87dc-57b3-892e-791e974fd03a	all-the-students	All The Students	ALLTHESTUDENTS	t	t	t	2024-08-28 00:28:45.42937+00	2024-08-28 00:28:45.42937+00	\N
01919662-87fe-5dbc-4b00-412d50590a2b	approved-partner-school	Approved Partner School	APPROVED-PARTNER-SCHOOL	t	f	t	2024-08-28 00:28:45.43769+00	2024-08-28 00:28:45.43769+00	01919662-87fb-d63d-788d-7417e752f5d0
01919662-8800-b5d6-dff4-97b4627082b9	another-approved-partner-school	Another Approved Partner School	ANOTHER-APPROVED-PARTNER-SCHOOL	t	f	t	2024-08-28 00:28:45.44006+00	2024-08-28 00:28:45.44006+00	01919662-87fb-6ad2-8227-c1e38adf0907
6e074695-be6f-49db-a3a8-cd242c61f6a4	dummy-org	Dummy Org	\N	f	f	f	2025-09-15 22:26:38.419067+00	2025-09-15 22:26:38.419067+00	\N
c631f993-a53c-4fdb-8ec2-35142a7eb575	dummy-school-org	Dummy School Org	\N	f	f	f	2025-09-15 22:26:38.419067+00	2025-09-15 22:26:38.419067+00	\N
\.


--
-- Data for Name: volunteer_partner_orgs; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.volunteer_partner_orgs (id, key, name, receive_weekly_hour_summary_email, created_at, updated_at) FROM stdin;
01919662-87f7-ecae-08ec-2d9b6c13ba3c	big-telecom	Big Telecom	t	2024-08-28 00:28:45.431653+00	2024-08-28 00:28:45.431653+00
01919662-87f7-e08c-976a-8abd40c8fd45	health-co	Health Co	f	2024-08-28 00:28:45.432353+00	2024-08-28 00:28:45.432353+00
b55302ea-9a9e-408c-b00c-3874f42e0e18	dummy-org	Dummy Org	f	2025-09-15 22:26:38.419067+00	2025-09-15 22:26:38.419067+00
\.


--
-- Data for Name: associated_partners; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.associated_partners (id, key, volunteer_partner_org_id, student_partner_org_id, student_sponsor_org_id, created_at, updated_at) FROM stdin;
01919662-8803-be1b-0fd6-aa2196aa1679	associatedWithSponsorOrg	01919662-87f7-ecae-08ec-2d9b6c13ba3c	\N	01919662-8800-b331-97c6-6521b0dfd65b	2024-08-28 00:28:45.443793+00	2024-08-28 00:28:45.443793+00
01919662-8803-08c7-826d-541f8e9b4a28	associatedWithPartnerOrg	01919662-87f7-ecae-08ec-2d9b6c13ba3c	01919662-87dc-1b9c-e053-326c64a2edbc	\N	2024-08-28 00:28:45.444321+00	2024-08-28 00:28:45.444321+00
\.


--
-- Data for Name: weekdays; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.weekdays (id, day, created_at, updated_at) FROM stdin;
1	Sunday	2024-08-28 00:28:43.724175+00	2024-08-28 00:28:43.724175+00
2	Monday	2024-08-28 00:28:43.724767+00	2024-08-28 00:28:43.724767+00
3	Tuesday	2024-08-28 00:28:43.725101+00	2024-08-28 00:28:43.725101+00
4	Wednesday	2024-08-28 00:28:43.725431+00	2024-08-28 00:28:43.725431+00
5	Thursday	2024-08-28 00:28:43.725754+00	2024-08-28 00:28:43.725754+00
6	Friday	2024-08-28 00:28:43.726137+00	2024-08-28 00:28:43.726137+00
7	Saturday	2024-08-28 00:28:43.726496+00	2024-08-28 00:28:43.726496+00
\.


--
-- Data for Name: availabilities; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.availabilities (id, user_id, weekday_id, available_start, available_end, timezone, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: availability_histories; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.availability_histories (id, user_id, weekday_id, available_start, available_end, timezone, recorded_at, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: direct_message_conversations; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.direct_message_conversations (id, volunteer_id, student_id, created_at, updated_at, student_last_seen, volunteer_last_seen) FROM stdin;
\.


--
-- Data for Name: censored_direct_messages; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.censored_direct_messages (id, conversation_id, sender_id, message, censored_by, reasons, blocked, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: censored_session_messages; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.censored_session_messages (id, sender_id, message, session_id, censored_by, sent_at, shown) FROM stdin;
\.


--
-- Data for Name: certifications; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.certifications (id, name, created_at, updated_at, active) FROM stdin;
1	prealgebra	2024-08-28 00:28:43.997261+00	2024-08-28 00:28:44.154065+00	t
2	statistics	2024-08-28 00:28:43.997703+00	2024-08-28 00:28:44.154065+00	t
3	geometry	2024-08-28 00:28:43.997959+00	2024-08-28 00:28:44.154065+00	t
4	biology	2024-08-28 00:28:43.998196+00	2024-08-28 00:28:44.154065+00	t
5	chemistry	2024-08-28 00:28:43.998418+00	2024-08-28 00:28:44.154065+00	t
6	physicsOne	2024-08-28 00:28:43.998685+00	2024-08-28 00:28:44.154065+00	t
7	physicsTwo	2024-08-28 00:28:43.998996+00	2024-08-28 00:28:44.154065+00	t
8	environmentalScience	2024-08-28 00:28:43.999253+00	2024-08-28 00:28:44.154065+00	t
12	satMath	2024-08-28 00:28:44.00029+00	2024-08-28 00:28:44.154065+00	t
13	satReading	2024-08-28 00:28:44.000532+00	2024-08-28 00:28:44.154065+00	t
14	collegeCounseling	2024-08-28 00:28:44.000766+00	2024-08-28 00:28:44.154065+00	t
16	algebraOne	2024-08-28 00:28:44.001316+00	2024-08-28 00:28:44.154065+00	t
17	algebraTwo	2024-08-28 00:28:44.001596+00	2024-08-28 00:28:44.154065+00	t
18	trigonometry	2024-08-28 00:28:44.001855+00	2024-08-28 00:28:44.154065+00	t
19	precalculus	2024-08-28 00:28:44.002111+00	2024-08-28 00:28:44.154065+00	t
20	calculusAB	2024-08-28 00:28:44.002365+00	2024-08-28 00:28:44.154065+00	t
21	calculusBC	2024-08-28 00:28:44.002603+00	2024-08-28 00:28:44.154065+00	t
22	reading	2024-08-28 00:28:44.089401+00	2024-08-28 00:28:44.154065+00	t
23	usHistory	2024-08-28 00:28:44.11297+00	2024-08-28 00:28:44.154065+00	t
24	collegePrep	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.154065+00	t
25	collegeList	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.154065+00	t
26	collegeApps	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.154065+00	t
27	applicationEssays	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.154065+00	t
28	financialAid	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.154065+00	t
9	essays	2024-08-28 00:28:43.999563+00	2024-08-28 00:28:44.154065+00	f
10	applications	2024-08-28 00:28:43.999801+00	2024-08-28 00:28:44.154065+00	f
11	planning	2024-08-28 00:28:44.000063+00	2024-08-28 00:28:44.154065+00	f
29	essayPlanning	2024-08-28 00:28:44.157676+00	2024-08-28 00:28:44.157676+00	t
30	essayFeedback	2024-08-28 00:28:44.157676+00	2024-08-28 00:28:44.157676+00	t
15	humanitiesEssays	2024-08-28 00:28:44.001035+00	2024-08-28 00:28:44.154065+00	f
31	coachingStrategies	2025-08-18 21:59:53.751421+00	2025-08-18 21:59:53.751421+00	t
32	academicIntegrity	2025-08-18 21:59:53.751421+00	2025-08-18 21:59:53.751421+00	t
33	dei	2025-08-18 21:59:53.751421+00	2025-08-18 21:59:53.751421+00	t
34	communitySafety	2025-08-18 21:59:53.751421+00	2025-08-18 21:59:53.751421+00	t
35	worldHistory	2026-07-15 13:51:40.34036+00	2026-07-15 13:51:40.34036+00	t
\.


--
-- Data for Name: certification_subject_unlocks; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.certification_subject_unlocks (subject_id, certification_id, created_at, updated_at) FROM stdin;
1	1	2024-08-28 00:28:44.016946+00	2024-08-28 00:28:44.016946+00
9	2	2024-08-28 00:28:44.017226+00	2024-08-28 00:28:44.017226+00
4	3	2024-08-28 00:28:44.01751+00	2024-08-28 00:28:44.01751+00
10	4	2024-08-28 00:28:44.017803+00	2024-08-28 00:28:44.017803+00
11	5	2024-08-28 00:28:44.018033+00	2024-08-28 00:28:44.018033+00
12	6	2024-08-28 00:28:44.018257+00	2024-08-28 00:28:44.018257+00
13	7	2024-08-28 00:28:44.018486+00	2024-08-28 00:28:44.018486+00
14	8	2024-08-28 00:28:44.018744+00	2024-08-28 00:28:44.018744+00
17	9	2024-08-28 00:28:44.019006+00	2024-08-28 00:28:44.019006+00
19	10	2024-08-28 00:28:44.019247+00	2024-08-28 00:28:44.019247+00
18	11	2024-08-28 00:28:44.019475+00	2024-08-28 00:28:44.019475+00
15	12	2024-08-28 00:28:44.01972+00	2024-08-28 00:28:44.01972+00
16	13	2024-08-28 00:28:44.020042+00	2024-08-28 00:28:44.020042+00
20	15	2024-08-28 00:28:44.020278+00	2024-08-28 00:28:44.020278+00
2	16	2024-08-28 00:28:44.020522+00	2024-08-28 00:28:44.020522+00
3	17	2024-08-28 00:28:44.020783+00	2024-08-28 00:28:44.020783+00
5	18	2024-08-28 00:28:44.02102+00	2024-08-28 00:28:44.02102+00
6	19	2024-08-28 00:28:44.021264+00	2024-08-28 00:28:44.021264+00
7	20	2024-08-28 00:28:44.021504+00	2024-08-28 00:28:44.021504+00
8	21	2024-08-28 00:28:44.021736+00	2024-08-28 00:28:44.021736+00
25	22	2024-08-28 00:28:44.089401+00	2024-08-28 00:28:44.089401+00
26	23	2024-08-28 00:28:44.11297+00	2024-08-28 00:28:44.11297+00
27	24	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.14612+00
28	25	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.14612+00
29	26	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.14612+00
30	27	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.14612+00
31	28	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.14612+00
32	29	2024-08-28 00:28:44.157676+00	2024-08-28 00:28:44.157676+00
33	30	2024-08-28 00:28:44.157676+00	2024-08-28 00:28:44.157676+00
35	2	2026-07-04 22:18:22.081914+00	2026-07-04 22:18:22.081914+00
37	5	2026-07-04 22:18:22.081914+00	2026-07-04 22:18:22.081914+00
36	8	2026-07-04 22:18:22.081914+00	2026-07-04 22:18:22.081914+00
34	20	2026-07-04 22:18:22.081914+00	2026-07-04 22:18:22.081914+00
39	6	2026-07-15 13:51:40.3522+00	2026-07-15 13:51:40.3522+00
39	7	2026-07-15 13:51:40.3522+00	2026-07-15 13:51:40.3522+00
40	23	2026-07-15 13:51:40.3522+00	2026-07-15 13:51:40.3522+00
40	22	2026-07-15 13:51:40.3522+00	2026-07-15 13:51:40.3522+00
41	35	2026-07-15 13:51:40.3522+00	2026-07-15 13:51:40.3522+00
41	22	2026-07-15 13:51:40.3522+00	2026-07-15 13:51:40.3522+00
\.


--
-- Data for Name: clever_school_mapping; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.clever_school_mapping (clever_school_id, upchieve_school_id) FROM stdin;
\.


--
-- Data for Name: computed_subject_unlocks; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.computed_subject_unlocks (subject_id, certification_id, created_at, updated_at) FROM stdin;
21	16	2024-08-28 00:28:44.170777	2024-08-28 00:28:44.170777
21	3	2024-08-28 00:28:44.170777	2024-08-28 00:28:44.170777
21	2	2024-08-28 00:28:44.170777	2024-08-28 00:28:44.170777
22	16	2024-08-28 00:28:44.170777	2024-08-28 00:28:44.170777
22	3	2024-08-28 00:28:44.170777	2024-08-28 00:28:44.170777
22	18	2024-08-28 00:28:44.170777	2024-08-28 00:28:44.170777
22	2	2024-08-28 00:28:44.170777	2024-08-28 00:28:44.170777
23	2	2024-08-28 00:28:44.170777	2024-08-28 00:28:44.170777
23	19	2024-08-28 00:28:44.170777	2024-08-28 00:28:44.170777
24	19	2024-08-28 00:28:44.170777	2024-08-28 00:28:44.170777
\.


--
-- Data for Name: contact_form_submissions; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.contact_form_submissions (id, user_id, user_email, message, topic, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: report_reasons; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.report_reasons (id, reason, created_at, updated_at) FROM stdin;
1	[Immediate ban] Student extremely rude/inappropriate	2024-08-28 00:28:44.025381+00	2024-08-28 00:28:44.025381+00
2	I am worried for the immediate safety of this student	2024-08-28 00:28:44.025757+00	2024-08-28 00:28:44.025757+00
3	LEGACY: Student was unresponsive	2024-08-28 00:28:44.026016+00	2024-08-28 00:28:44.026016+00
4	LEGACY: Technical issue	2024-08-28 00:28:44.026311+00	2024-08-28 00:28:44.026311+00
5	LEGACY: Other	2024-08-28 00:28:44.026549+00	2024-08-28 00:28:44.026549+00
6	Coach asked me to connect off of UPchieve	2024-08-28 00:28:44.174187+00	2024-08-28 00:28:44.174187+00
7	Coach made me feel uncomfortable or unsafe	2024-08-28 00:28:44.174187+00	2024-08-28 00:28:44.174187+00
8	Coach used inappropriate language	2024-08-28 00:28:44.174187+00	2024-08-28 00:28:44.174187+00
9	Coach talked about inappropriate and offensive topics	2024-08-28 00:28:44.174187+00	2024-08-28 00:28:44.174187+00
\.


--
-- Data for Name: direct_message_reports; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.direct_message_reports (id, conversation_id, report_reason_id, report_message, reporting_user_id, reported_user_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: session_flags; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_flags (id, name, created_at, updated_at) FROM stdin;
1	Absent student	2024-08-28 00:28:44.022047+00	2024-08-28 00:28:44.022047+00
2	Absent volunteer	2024-08-28 00:28:44.022409+00	2024-08-28 00:28:44.022409+00
3	Low session rating from coach	2024-08-28 00:28:44.022686+00	2024-08-28 00:28:44.022686+00
4	Low session rating from student	2024-08-28 00:28:44.022924+00	2024-08-28 00:28:44.022924+00
5	Low coach rating from student	2024-08-28 00:28:44.02329+00	2024-08-28 00:28:44.02329+00
6	Reported	2024-08-28 00:28:44.023525+00	2024-08-28 00:28:44.023525+00
9	Comment from student	2024-08-28 00:28:44.024253+00	2024-08-28 00:28:44.024253+00
10	Comment from volunteer	2024-08-28 00:28:44.024522+00	2024-08-28 00:28:44.024522+00
11	Has been unmatched	2024-08-28 00:28:44.024787+00	2024-08-28 00:28:44.024787+00
12	Has had technical issues	2024-08-28 00:28:44.025073+00	2024-08-28 00:28:44.025073+00
7	Pressuring coach	2024-08-28 00:28:44.023773+00	2024-08-28 00:28:44.143891+00
8	Mean or inappropriate	2024-08-28 00:28:44.024009+00	2024-08-28 00:28:44.143891+00
13	PII	2024-08-28 00:28:44.143891+00	2024-08-28 00:28:44.143891+00
14	Graded assignment	2024-08-28 00:28:44.143891+00	2024-08-28 00:28:44.143891+00
15	Coach uncomfortable	2024-08-28 00:28:44.143891+00	2024-08-28 00:28:44.143891+00
16	Student in distress	2024-08-28 00:28:44.143891+00	2024-08-28 00:28:44.143891+00
17	Coach reported student DM	2024-08-28 00:28:44.174187+00	2024-08-28 00:28:44.174187+00
18	Student reported coach DM	2024-08-28 00:28:44.174187+00	2024-08-28 00:28:44.174187+00
25	Hate speech	2025-03-26 22:14:09.855431+00	2025-03-26 22:14:09.855431+00
26	Inappropriate conversation	2025-03-26 22:14:09.855431+00	2025-03-26 22:14:09.855431+00
27	Platform circumvention	2025-03-26 22:14:09.855431+00	2025-03-26 22:14:09.855431+00
28	Personally identifiable information	2025-03-26 22:14:09.855431+00	2025-03-26 22:14:09.855431+00
29	Safety concern	2025-03-26 22:14:09.855431+00	2025-03-26 22:14:09.855431+00
30	General moderation concern	2025-03-26 22:14:09.855431+00	2025-03-26 22:14:09.855431+00
31	Live media ban	2025-09-09 15:16:33.85088+00	2025-09-09 15:16:33.85088+00
38	Whiteboard Image Moderation Concern	2026-08-25 18:19:12.477543+00	2026-08-25 18:19:12.477543+00
\.


--
-- Data for Name: direct_message_flags; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.direct_message_flags (id, conversation_id, session_flag_id, censored_message_id, reviewed_at, created_at, updated_at, report_id) FROM stdin;
\.


--
-- Data for Name: direct_messages; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.direct_messages (id, conversation_id, sender_id, contents, created_at, updated_at, sent_while_shadowbanned) FROM stdin;
\.


--
-- Data for Name: email_domain_blocklist; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.email_domain_blocklist (id, domain, created_at, updated_at) FROM stdin;
4560	0-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4561	027168.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4562	062e.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4563	0815.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4564	0815.su	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4565	0845.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4566	0box.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4567	0cd.cn	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4568	0clickemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4569	0n0ff.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4570	0nelce.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4571	0rg.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4572	0v.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4573	0w.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4574	0wnd.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4575	0wnd.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4576	0x207.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4577	1-8.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4578	1-second-mail.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4579	1-tm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4580	10-minute-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4581	1000rebates.stream	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4582	100likers.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4583	105kg.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4584	10dk.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4585	10mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4586	10mail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4587	10mail.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4588	10mail.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4589	10minmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4590	10minut.com.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4591	10minut.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4592	10minutemail.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4593	10minutemail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4594	10minutemail.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4595	10minutemail.co.za	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4596	10minutemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4597	10minutemail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4598	10minutemail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4599	10minutemail.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4600	10minutemail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4601	10minutemail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4602	10minutemail.nl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4603	10minutemail.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4604	10minutemail.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4605	10minutemailbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4606	10minutemails.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4607	10minutenemail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4608	10minutenmail.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4609	10minutesmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4610	10minutesmail.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4611	10minutmail.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4612	10x9.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4613	11163.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4614	123-m.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4615	12hosting.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4616	12houremail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4617	12minutemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4618	12minutemail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4619	12storage.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4620	140unichars.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4621	147.cl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4622	14n.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4623	15qm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4624	189.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4625	1blackmoon.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4626	1ce.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4627	1chuan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4628	1clck2.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4629	1fsdfdsfsdf.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4630	1mail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4631	1pad.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4632	1s.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4633	1sec.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4634	1secmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4635	1secmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4636	1secmail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4637	1secmail.space	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4638	1secmail.website	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4639	1st-forms.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4640	1to1mail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4641	1trick.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4642	1usemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4643	1webmail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4644	1xp.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4645	1zhuan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4646	2012-2016.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4647	20email.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4648	20email.it	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4649	20mail.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4650	20mail.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4651	20mail.it	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4652	20minutemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4653	20minutemail.it	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4654	20minutesmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4655	20mm.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4656	2120001.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4657	21cn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4658	247web.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4659	24hinbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4660	24hourmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4661	24hourmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4662	25u.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4663	2anom.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4664	2chmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4665	2ether.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4666	2fdgdfgdfgdf.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4667	2odem.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4668	2prong.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4669	2wc.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4670	300book.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4671	30mail.ir	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4672	30minutemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4673	30wave.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4674	3202.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4675	36ru.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4676	3a88.dev	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4677	3d-painting.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4678	3fdn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4679	3l6.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4680	3mail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4681	3trtretgfrfe.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4682	4-n.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4683	4057.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4684	418.dk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4685	42o.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4686	42web.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4687	48dz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4688	48hr.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4689	4gfdsgfdgfd.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4690	4k5.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4691	4mail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4692	4mail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4693	4nextmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4694	4nmv.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4695	4pu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4696	4tb.host	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4697	4warding.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4698	4warding.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4699	4warding.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4700	50set.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4701	55hosting.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4702	5ghgfhfghfgh.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4703	5gramos.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4704	5july.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4705	5mail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4706	5mail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4707	5minutemail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4708	5oz.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4709	5tb.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4710	5x25.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4711	5ymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4712	60minutemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4713	672643.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4714	675hosting.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4715	675hosting.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4716	675hosting.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4717	6hjgjhgkilkj.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4718	6ip.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4719	6mail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4720	6mail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4721	6mail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4722	6n9.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4723	6paq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4724	6somok.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4725	6url.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4726	75hosting.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4727	75hosting.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4728	75hosting.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4729	7days-printing.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4730	7mail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4731	7mail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4732	7tags.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4733	80665.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4734	8127ep.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4735	8mail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4736	8mail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4737	8mail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4738	99.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4739	99cows.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4740	99experts.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4741	9mail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4742	9me.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4743	9mot.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4744	9ox.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4745	9q.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4746	a-bc.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4747	a-germandu.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4748	a45.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4749	a7996.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4750	aa5zy64.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4751	aakk.link	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4752	aakkmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4753	aaqwe.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4754	aaqwe.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4755	abacuswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4756	abakiss.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4757	abatido.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4758	abcmail.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4759	abevw.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4760	abilitywe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4761	abouse.space	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4762	abovewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4763	absolutewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4764	abundantwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4765	abusemail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4766	abuser.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4767	abyssmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4768	ac20mail.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4769	academiccommunity.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4770	academywe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4771	acceleratewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4772	accentwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4773	acceptwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4774	acclaimwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4775	accordwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4776	accreditedwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4777	acedby.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4778	achievementwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4779	achievewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4780	acornwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4781	acrossgracealley.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4782	acrylicwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4783	activatewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4784	activitywe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4785	acucre.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4786	acuitywe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4787	acumenwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4788	adaptivewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4789	adaptwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4790	add3000.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4791	addictingtrailers.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4792	addmails.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4793	addrin.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4794	adeptwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4795	adfskj.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4796	adios.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4797	adiq.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4798	aditus.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4799	admiralwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4800	adn3t.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4801	ado888.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4802	adobeccepdm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4803	adoniswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4804	adpugh.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4805	adroh.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4806	adsd.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4807	adubiz.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4808	adult-work.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4809	advantagewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4810	advantimo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4811	adventurewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4812	adventwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4813	advisorwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4814	advitise.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4815	advocatewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4816	adwaterandstir.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4817	aegde.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4818	aegia.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4819	aegiscorp.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4820	aegiswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4821	aelo.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4822	aeonpsi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4823	afarek.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4824	afeeyah.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4825	affiliate-nebenjob.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4826	affiliatedwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4827	affilikingz.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4828	affinitywe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4829	affluentwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4830	affordablewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4831	afia.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4832	afrobacon.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4833	aftercorporation.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4834	afterhourswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4835	afternea.sbs	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4836	agedmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4837	agendawe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4838	agger.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4839	agilewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4840	agiuse.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4841	agorawe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4842	agtx.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4843	aheadwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4844	ahem.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4845	ahk.jp	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4846	ahmedkhlef.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4847	ahvin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4848	ailicke.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4849	air2token.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4850	airmailbox.website	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4851	aiworldx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4852	aixnv.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4853	ajaxapp.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4854	akapost.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4855	akerd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4856	akgq701.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4857	akmail.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4858	akugu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4859	al-qaeda.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4860	albionwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4861	alchemywe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4862	aleh.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4863	alfaceti.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4864	aliaswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4865	alienware13.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4866	aligamel.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4867	alina-schiesser.ch	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4868	alisaol.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4869	alisongamel.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4870	alisree.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4871	alivance.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4872	alivewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4873	all-cats.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4874	allaccesswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4875	allamericanwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4876	allaroundwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4877	alldirectbuy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4878	allegiancewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4879	allegrowe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4880	allemojikeyboard.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4881	allfreemail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4882	allgoodwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4883	alliancewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4884	allinonewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4885	allofthem.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4886	alloutwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4887	allowed.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4888	alloywe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4889	allprowe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4890	allreview4u.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4891	allseasonswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4892	allstarwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4893	allthegoodnamesaretaken.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4894	allurewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4895	allwebemails.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4896	almatips.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4897	almondwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4898	alosp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4899	alph.wtf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4900	alpha-web.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4901	alphaomegawe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4902	alpinewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4903	alreval.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4904	altairwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4905	altitudewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4906	altmails.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4907	altuswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4908	aluimport.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4909	ama-trade.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4910	ama-trans.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4911	amadeuswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4912	amail.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4913	amail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4914	amail1.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4915	amail4.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4916	amazingly.online	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4917	amazon-aws.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4918	amberwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4919	ambiancewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4920	ambitiouswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4921	amelabs.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4922	americanawe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4923	americasbestwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4924	americaswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4925	amex409.monster	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4926	amicuswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4927	amilegit.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4928	aminating.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4929	amiri.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4930	amiriindustries.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4931	amplewe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4932	amplifiedwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4933	amplifywe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4934	ampsylike.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4935	analogwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4936	analysiswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4937	analyticalwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4938	analyticswe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4939	analyticwe.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4940	anappfor.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4941	anappthat.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4942	anarac.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4943	andreihusanu.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4944	andthen.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4945	animesos.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4946	aniross.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4947	anit.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4948	ano-mail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4949	anon-mail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4950	anonbox.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4951	anonmail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4952	anonmails.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4953	anonymail.dk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4954	anonymbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4955	anonymized.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4956	anonymousness.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4957	anotherdomaincyka.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4958	anquandx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4959	ansibleemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4960	anthony-junkmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4961	antireg.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4962	antireg.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4963	antispam.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4964	antispam24.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4965	antispammail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4966	any.pink	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4967	anyalias.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4968	anypng.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4969	aoeuhtns.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4970	apfelkorps.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4971	aphlog.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4972	apkmd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4973	appc.se	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4974	appinventor.nl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4975	appixie.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4976	apps.dj	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4977	appzily.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4978	aprte.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4979	arcadein.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4980	arduino.hk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4981	ares.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4982	ariaz.jetzt	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4983	armyspy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4984	aron.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4985	arroisijewellery.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4986	art-en-ligne.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4987	artman-conception.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4988	arur01.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4989	arurgitu.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4990	arvato-community.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4991	asaption.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4992	aschenbrandt.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4993	asciibinder.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4994	asdasd.nl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4995	asdasd.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4996	ashleyandrew.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4997	asimarif.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4998	ask-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
4999	asorent.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5000	ass.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5001	asso.st	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5002	assurmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5003	astonut.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5004	astroempires.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5005	asu.mx	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5006	asu.su	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5007	at.hm	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5008	at0mik.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5009	atnextmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5010	attnetwork.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5011	aubady.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5012	augmentationtechnology.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5013	ausgefallen.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5014	auti.st	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5015	autorobotica.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5016	autosouvenir39.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5017	autotwollow.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5018	autowb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5019	averdov.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5020	avia-tonic.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5021	avls.pt	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5022	avtolev.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5023	awa.pics	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5024	awatum.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5025	awdrt.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5026	awesome47.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5027	awiki.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5028	awsoo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5029	axiz.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5030	axon7zte.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5031	axsup.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5032	ayakamail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5033	azazazatashkent.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5034	azcomputerworks.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5035	azmeil.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5036	azuretechtalk.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5037	b1of96u.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5038	b2bx.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5039	b2cmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5040	b7s.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5041	backilnge.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5042	bacteroidmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5043	badgerland.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5044	badoop.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5045	badpotato.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5046	balaket.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5047	balawo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5048	bangban.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5049	banit.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5050	banit.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5051	bank-opros1.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5052	bareed.ws	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5053	barooko.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5054	barryogorman.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5055	bartdevos.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5056	basscode.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5057	bauwerke-online.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5058	bazaaboom.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5059	bbbbyyzz.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5060	bbhost.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5061	bbitf.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5062	bbitj.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5063	bbitq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5064	bcaoo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5065	bcast.ws	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5066	bcb.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5067	bccto.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5068	bcm.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5069	bcooq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5070	bdm.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5071	bdmuzic.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5072	beaconmessenger.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5073	bearsarefuzzy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5074	beastmail.space	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5075	beddly.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5076	beefmilk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5077	begemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5078	belamail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5079	belgianairways.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5080	belljonestax.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5081	beluckygame.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5082	benipaula.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5083	benphim.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5084	bepureme.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5085	beribase.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5086	beribaza.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5087	berirabotay.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5088	berwie.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5089	best-hosting.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5090	best-john-boats.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5091	best-temp-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5092	best-vpn.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5093	bestchoiceusedcar.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5094	bestlistbase.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5095	bestoption25.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5096	bestparadize.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5097	bestsoundeffects.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5098	besttempmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5099	beta.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5100	betr.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5101	bflcafe.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5102	bgtmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5103	bgx.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5104	bheps.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5105	bhuxp.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5106	bidourlnks.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5107	big1.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5108	bigprofessor.so	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5109	bigstring.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5110	bigwhoop.co.za	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5111	bij.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5112	bin-ich.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5113	binafex.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5114	binbx.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5115	binech.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5116	binich.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5117	binka.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5118	binkmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5119	binnary.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5120	bio-muesli.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5121	bio-muesli.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5122	bione.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5123	bitwhites.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5124	bitymails.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5125	biz.st	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5126	blackgoldagency.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5127	blackmarket.to	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5128	bladesmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5129	blip.ch	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5130	blip.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5131	blnkt.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5132	block521.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5133	blogmyway.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5134	blogos.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5135	blogspam.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5136	blondemorkin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5137	blondmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5138	bltiwd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5139	bluedumpling.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5140	bluewerks.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5141	bnote.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5142	boatmail.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5143	bobgf.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5144	bobgf.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5145	bobmail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5146	bobmurchison.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5147	boerakemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5148	bofthew.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5149	bonobo.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5150	boofx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5151	bookthemmore.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5152	bootssl.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5153	bootybay.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5154	bored.lol	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5155	borged.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5156	borged.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5157	borged.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5158	bot.nu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5159	botgetlink.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5160	boun.cr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5161	bouncr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5162	box-mail.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5163	box-mail.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5164	boxem.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5165	boxem.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5166	boxfi.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5167	boxformail.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5168	boximail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5169	boxlet.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5170	boxlet.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5171	boxmach.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5172	boxmail.lol	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5173	boxomail.live	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5174	boxtemp.com.br	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5175	boyaga.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5176	bptfp.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5177	brand-app.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5178	brandallday.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5179	brashbeat.online	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5180	brasx.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5181	breakthru.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5182	brefmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5183	brennendesreich.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5184	briefalpha.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5185	briggsmarcus.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5186	broadbandninja.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5187	bskyx.fun	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5188	bsnow.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5189	bspamfree.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5190	bspooky.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5191	bst-72.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5192	btb-notes.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5193	btc.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5194	btcmail.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5195	btcmod.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5196	btizet.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5197	btsblock.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5198	buccalmassage.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5199	budaya-tionghoa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5200	budayationghoa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5201	buffemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5202	bugfoo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5203	bugmenever.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5204	bugmenot.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5205	bukhariansiddur.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5206	bulrushpress.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5207	bum.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5208	bumpymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5209	bunchofidiots.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5210	bund.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5211	bundes-li.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5212	bunsenhoneydew.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5213	burnthespam.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5214	burstmail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5215	business-degree.live	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5216	businessbackend.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5217	businesssuccessislifesuccess.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5218	buspad.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5219	bussitussi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5220	buy-blog.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5221	buymoreplays.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5222	buyordie.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5223	buyusdomain.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5224	buyusedlibrarybooks.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5225	buzzcluby.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5226	byagu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5227	byebyemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5228	byespm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5229	byom.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5230	c1ph3r.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5231	c4.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5232	c51vsgq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5233	caainpt.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5234	cachedot.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5235	cafesui.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5236	caftee.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5237	californiafitnessdeals.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5238	cam4you.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5239	cameraity.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5240	camping-grill.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5241	cancer-treatment.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5242	candymail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5243	cane.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5244	cantozil.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5245	capitalistdilemma.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5246	car101.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5247	carbtc.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5248	cars2.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5249	carsencyclopedia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5250	cartelera.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5251	caseedu.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5252	cashflow35.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5253	cashflow35.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5254	casualdx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5255	catgroup.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5256	cavi.mx	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5257	cbair.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5258	cbes.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5259	cbty.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5260	cbty.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5261	ccmail.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5262	ccqu.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5263	cctoolz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5264	cdfaq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5265	cdpa.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5266	ceed.se	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5267	cek.pm	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5268	cellurl.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5269	cengrop.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5270	centermail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5271	centermail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5272	certificenter.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5273	cetpass.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5274	cfo2go.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5275	ch.ma	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5276	chacuo.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5277	chaichuang.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5278	chalupaurybnicku.cz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5279	chammy.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5280	chansd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5281	chapsmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5282	chasefreedomactivate.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5283	chatich.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5284	chatworkstation.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5285	cheaphub.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5286	cheatmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5287	chenbot.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5288	chewydonut.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5289	chibakenma.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5290	chickenkiller.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5291	chielo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5292	childsavetrust.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5293	chilkat.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5294	chinamkm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5295	chingchongme.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5296	chithinh.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5297	chitthi.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5298	choco.la	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5299	chogmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5300	choicemail1.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5301	choigi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5302	chong-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5303	chong-mail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5304	chong-mail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5305	chophim.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5306	chosenx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5307	chumpstakingdumps.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5308	cigar-auctions.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5309	citmo.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5310	civikli.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5311	civx.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5312	ckaazaza.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5313	ckiso.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5314	ckvn.edu.vn	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5315	cl-cl.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5316	cl0ne.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5317	claimab.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5318	clandest.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5319	classesmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5320	claudd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5321	clearwatermail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5322	click-email.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5323	clickdeal.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5324	clipmail.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5325	clixser.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5326	clonemoi.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5327	cloud-mail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5328	cloudflare.gay	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5329	cloudsign.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5330	clout.wiki	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5331	clowmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5332	clrmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5333	cmail.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5334	cmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5335	cmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5336	cmail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5337	cmdkl.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5338	cmhvzylmfc.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5339	cnamed.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5340	cndps.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5341	cneemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5342	cnew.ir	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5343	cnieux.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5344	cnmsg.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5345	cnsds.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5346	co.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5347	coasah.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5348	cobarekyo1.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5349	cocoro.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5350	cocovpn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5351	codeandscotch.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5352	codeguard.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5353	codestar.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5354	codivide.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5355	coffeetimer24.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5356	coieo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5357	coin-host.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5358	coinlink.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5359	colabeta.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5360	colaname.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5361	coldemail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5362	collegewh.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5363	colorcastmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5364	compareshippingrates.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5365	completegolfswing.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5366	comwest.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5367	comyze.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5368	conf.work	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5369	confmin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5370	connho.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5371	consumerriot.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5372	contbay.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5373	cood.food	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5374	cooh-2.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5375	coolandwacky.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5376	coolimpool.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5377	copyhome.win	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5378	coreclip.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5379	corhash.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5380	cosmorph.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5381	cotasen.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5382	cotigz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5383	courrieltemporaire.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5384	coza.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5385	cpc.cx	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5386	crankhole.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5387	crapmail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5388	crastination.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5389	crazespaces.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5390	crazymailing.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5391	cream.pink	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5392	credit-loans.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5393	crepeau12.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5394	cringemonster.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5395	cross-law.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5396	cross-law.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5397	cross.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5398	crossmailjet.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5399	crossroadsmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5400	crunchcompass.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5401	crusthost.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5402	cs.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5403	csh.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5404	cszbl.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5405	ctmailing.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5406	ctos.ch	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5407	cu.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5408	cubene.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5409	cubiclink.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5410	cuendita.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5411	cuirushi.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5412	cuoly.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5413	cupbest.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5414	curlhph.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5415	currentmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5416	curryworld.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5417	cust.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5418	cutefrogs.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5419	cutout.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5420	cutradition.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5421	cutsup.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5422	cuvox.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5423	cxwet.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5424	cyber-innovation.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5425	cyber-phone.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5426	cycinst.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5427	cyclelove.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5428	cylab.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5429	cypi.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5430	d1yun.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5431	d3p.dk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5432	daabox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5433	dab.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5434	dacoolest.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5435	daemsteam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5436	daibond.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5437	daily-email.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5438	daintly.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5439	damai.webcam	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5440	dammexe.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5441	damnthespam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5442	dandikmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5443	dann.mywire.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5444	dao.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5445	daouse.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5446	darkharvestfilms.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5447	daryxfox.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5448	dasdasdascyka.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5449	dash-pads.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5450	dataarca.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5451	datarca.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5452	datazo.ca	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5453	datenschutz.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5454	datum2.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5455	davidkoh.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5456	davidlcreative.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5457	dawin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5458	daymail.life	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5459	daymailonline.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5460	dayrep.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5461	dbmail.one	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5462	dboso.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5463	dbunker.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5464	dcctb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5465	dcemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5466	ddcrew.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5467	de-a.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5468	dea-21olympic.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5469	deadaddress.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5470	deadchildren.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5471	deadfake.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5472	deadfake.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5473	deadfake.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5474	deadfake.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5475	deadspam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5476	deagot.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5477	dealja.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5478	deallabs.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5479	dealrek.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5480	decep.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5481	decodewp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5482	deekayen.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5483	deenur.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5484	deepconverts.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5485	deepmaster.fun	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5486	defomail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5487	degradedfun.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5488	deinbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5489	delayload.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5490	delayload.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5491	delikkt.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5492	delivrmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5493	delorex.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5494	deluxmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5495	demen.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5496	dengekibunko.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5497	dengekibunko.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5498	dengekibunko.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5499	deornaumail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5500	der-kombi.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5501	derkombi.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5502	derluxuswagen.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5503	desoz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5504	despam.it	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5505	despammed.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5506	dev-null.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5507	dev-null.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5508	dev-null.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5509	dev-null.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5510	devbike.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5511	developermail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5512	devnullmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5513	deyom.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5514	dharmatel.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5515	dhm.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5516	dhnow.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5517	dhy.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5518	dialogus.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5519	diapaulpainting.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5520	dicopto.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5521	diemhenvn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5522	digdig.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5523	digi-value.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5524	digital-message.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5525	digitalesbusiness.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5526	digitalmail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5527	digitalmariachis.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5528	digitalsanctuary.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5529	dildosfromspace.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5530	dim-coin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5531	dingbone.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5532	diolang.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5533	directmail24.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5534	dis.hopto.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5535	disaq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5536	disbox.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5537	disbox.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5538	discard.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5539	discard.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5540	discard.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5541	discard.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5542	discard.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5543	discard.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5544	discardmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5545	discardmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5546	discos4.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5547	dishcatfish.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5548	disign-concept.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5549	disign-revelation.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5550	dispo.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5551	dispomail.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5552	disposable-e.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5553	disposable-email.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5554	disposable.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5555	disposable.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5556	disposable.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5557	disposable.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5558	disposableaddress.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5559	disposableemailaddresses.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5560	disposableinbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5561	disposablemails.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5562	dispose.it	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5563	disposeamail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5564	disposemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5565	disposemymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5566	dispostable.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5567	divad.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5568	divermail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5569	divismail.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5570	diwaq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5571	dizigg.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5572	dldweb.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5573	dlemail.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5574	dmarc.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5575	dndent.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5576	dnses.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5577	doanart.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5578	dob.jp	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5579	dodgeit.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5580	dodgemail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5581	dodgit.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5582	dodgit.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5583	dodsi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5584	doiea.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5585	dolphinnet.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5586	domforfb1.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5587	domforfb18.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5588	domforfb19.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5589	domforfb2.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5590	domforfb23.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5591	domforfb27.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5592	domforfb29.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5593	domforfb3.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5594	domforfb4.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5595	domforfb5.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5596	domforfb6.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5597	domforfb7.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5598	domforfb8.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5599	domforfb9.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5600	domozmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5601	donebyngle.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5602	donemail.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5603	dongqing365.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5604	dontreg.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5605	dontsendmespam.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5606	doobb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5607	doojazz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5608	doquier.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5609	dotapodemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5610	dotman.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5611	dotmsg.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5612	dotslashrage.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5613	dotvu.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5614	dotzi.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5615	doublemail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5616	douchelounge.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5617	doulas.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5618	dozvon-spb.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5619	dp76.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5620	dpmurt.my	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5621	dpptd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5622	dr69.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5623	drdrb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5624	drdrb.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5625	dreamclarify.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5626	dred.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5627	drevo.si	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5628	drewzen.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5629	driftz.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5630	dripzgaming.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5631	drivetagdev.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5632	drivz.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5633	drmail.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5634	droolingfanboy.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5635	dropcake.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5636	dropjar.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5637	droplar.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5638	dropmail.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5639	dropsin.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5640	drowblock.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5641	druzik.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5642	dsgvo.party	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5643	dsgvo.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5644	dshfjdafd.cloud	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5645	dsiay.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5646	dsitip.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5647	dspwebservices.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5648	duam.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5649	duck2.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5650	dudmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5651	dugmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5652	duk33.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5653	dukedish.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5654	dumalu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5655	dump-email.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5656	dumpandjunk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5657	dumpmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5658	dumpyemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5659	durandinterstellar.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5660	duskmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5661	dusrui.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5662	dvdpit.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5663	dwse.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5664	dyceroprojects.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5665	dygovil.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5666	dz17.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5667	e-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5668	e-mail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5669	e-marketstore.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5670	e-pool.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5671	e-pool.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5672	e-tomarigi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5673	e3z.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5674	e4ward.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5675	eanok.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5676	eartin.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5677	ease.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5678	easy-trash-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5679	easymailer.live	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5680	easynetwork.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5681	easytrashmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5682	eatmea2z.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5683	eay.jp	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5684	ebbob.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5685	ebeschlussbuch.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5686	ecallheandi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5687	ecolo-online.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5688	ecstor.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5689	edgex.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5690	edinburgh-airporthotels.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5691	edny.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5692	edumail.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5693	edumail.edu.rs	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5694	edupolska.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5695	edv.to	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5696	ee1.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5697	ee2.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5698	eeedv.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5699	eelmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5700	efxs.ca	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5701	eggur.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5702	egvoo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5703	egzones.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5704	einmalmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5705	einrot.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5706	einrot.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5707	eintagsmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5708	eiveg.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5709	elearningjournal.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5710	electro.mn	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5711	elerso.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5712	eligou.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5713	elitevipatlantamodels.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5714	elki-mkzn.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5715	elobits.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5716	email-fake.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5717	email-fake.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5718	email-fake.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5719	email-fake.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5720	email-fake.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5721	email-fake.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5722	email-free.online	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5723	email-jetable.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5724	email-lab.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5725	email-temp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5726	email.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5727	email.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5728	email1.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5729	email10p.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5730	email60.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5731	email84.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5732	emailabox.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5733	emailage.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5734	emailage.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5735	emailage.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5736	emailage.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5737	emailage.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5738	emailaoa.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5739	emailate.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5740	emailawb.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5741	emailbbox.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5742	emailbin.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5743	emailcbox.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5744	emailcu.icu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5745	emaildbox.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5746	emaildienst.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5747	emaildrop.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5748	emailfake.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5749	emailfake.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5750	emailforyou.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5751	emailfoxi.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5752	emailfreedom.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5753	emailgenerator.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5754	emailgo.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5755	emailias.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5756	emailigo.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5757	emailinfive.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5758	emailisvalid.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5759	emaillime.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5760	emailmiser.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5761	emailna.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5762	emailnax.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5763	emailnow.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5764	emailo.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5765	emailondeck.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5766	emailportal.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5767	emailproxsy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5768	emailresort.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5769	emailrod.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5770	emails.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5771	emailsecurer.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5772	emailsensei.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5773	emailsingularity.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5774	emailspam.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5775	emailspam.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5776	emailspam.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5777	emailspam.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5778	emailspam.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5779	emailsy.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5780	emailtech.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5781	emailtemporanea.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5782	emailtemporanea.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5783	emailtemporar.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5784	emailtemporario.com.br	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5785	emailthe.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5786	emailtmp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5787	emailto.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5788	emailure.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5789	emailvb.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5790	emailwarden.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5791	emailxfer.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5792	emaily.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5793	emailz.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5794	emailz.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5795	emailz.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5796	emailz.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5797	emeil.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5798	emeil.ir	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5799	emeraldwebmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5800	emergencymail.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5801	emkei.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5802	emkei.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5803	emkei.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5804	emkei.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5805	emkei.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5806	eml.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5807	emlhub.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5808	emlpro.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5809	emltmp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5810	empireanime.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5811	emstjzh.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5812	emz.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5813	enayu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5814	end.tw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5815	endob.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5816	enterto.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5817	envy17.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5818	eoffice.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5819	eoopy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5820	eosada.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5821	eoslux.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5822	eoutrbl.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5823	ep77.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5824	epb.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5825	epbox.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5826	epbox.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5827	ephemail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5828	ephemeral.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5829	eposta.buzz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5830	eposta.work	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5831	epostal.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5832	epostal.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5833	eqiluxspam.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5834	ereplyzy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5835	ericjohnson.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5836	eripo.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5837	ero-tube.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5838	erth.nl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5839	esadverse.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5840	esbano-ru.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5841	esc.la	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5842	escapehatchapp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5843	esemay.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5844	esgeneri.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5845	esiix.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5846	esprity.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5847	estate-invest.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5848	esterace.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5849	eth2btc.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5850	ether123.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5851	ethereum1.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5852	ethersports.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5853	ethersportz.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5854	etotvibor.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5855	etranquil.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5856	etranquil.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5857	etranquil.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5858	euaqa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5859	euucn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5860	evanfox.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5861	eveav.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5862	evilcomputer.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5863	evnft.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5864	evopo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5865	evusd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5866	evvgo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5867	evyush.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5868	ewebrus.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5869	examstudy.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5870	exbts.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5871	exclussi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5872	exdonuts.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5873	exelica.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5874	existiert.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5875	exitbit.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5876	exitstageleft.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5877	exmab.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5878	expiredtoaster.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5879	explodemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5880	express.net.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5881	extracurricularsociety.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5882	extremail.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5883	exweme.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5884	eyepaste.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5885	eynlong.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5886	ez.lv	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5887	ezehe.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5888	ezfill.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5889	ezonemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5890	ezstest.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5891	ezua.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5892	ezztt.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5893	f4k.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5894	facebook-email.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5895	facebook-email.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5896	facebook-email.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5897	facebookmail.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5898	facebookmail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5899	facemac.website	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5900	fackme.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5901	fadingemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5902	faecesmail.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5903	fag.wf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5904	failbone.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5905	faithkills.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5906	fake-box.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5907	fake-email.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5908	fake-mail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5909	fake-mail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5910	fake-mail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5911	fakedemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5912	fakeinbox.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5913	fakeinbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5914	fakeinbox.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5915	fakeinbox.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5916	fakeinbox.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5917	fakeinbox.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5918	fakeinformation.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5919	fakemail.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5920	fakemail.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5921	fakemailgenerator.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5922	fakemailz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5923	fallinhay.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5924	famamail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5925	fammix.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5926	fanclub.pm	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5927	fangoh.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5928	fanicle.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5929	fansworldwide.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5930	fantasymail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5931	farrse.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5932	fasssd.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5933	fasssd.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5934	fast-email.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5935	fast-mail.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5936	fastacura.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5937	fastchevy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5938	fastchrysler.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5939	fasternet.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5940	fastkawasaki.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5941	fastmail.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5942	fastmazda.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5943	fastmitsubishi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5944	fastnissan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5945	fastsubaru.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5946	fastsuzuki.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5947	fasttoyota.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5948	fastyamaha.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5949	fatflap.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5950	faxico.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5951	fbma.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5952	fddns.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5953	fdfdsfds.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5954	featcore.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5955	femailtor.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5956	fer-gabon.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5957	ferdomnermail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5958	fermaxxi.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5959	feroxid.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5960	fettometern.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5961	fexbox.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5962	fexbox.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5963	fexpost.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5964	fextemp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5965	fft.edu.do	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5966	ficken.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5967	fictionsite.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5968	fightallspam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5969	figjs.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5970	figshot.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5971	figurescoin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5972	fiifke.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5973	filbert4u.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5974	filberts4u.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5975	filetodrive.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5976	film-blog.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5977	filzmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5978	findemail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5979	findu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5980	finews.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5981	fingso.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5982	fir.hk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5983	fira.my	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5984	firemailbox.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5985	fitnesrezink.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5986	fivemail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5987	fivermail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5988	fixmail.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5989	fizmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5990	fkainc.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5991	flaimenet.ir	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5992	fleckens.hu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5993	flemail.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5994	flexvio.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5995	fliegender.fish	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5996	flowu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5997	flu.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5998	fluidsoft.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
5999	flurred.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6000	fly-ts.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6001	flyinggeek.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6002	flymail.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6003	flyspam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6004	flyzy.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6005	fncp.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6006	fncp.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6007	fog.one	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6008	foobarbot.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6009	footard.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6010	foreastate.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6011	forecastertests.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6012	foreskin.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6013	foreskin.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6014	foreskin.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6015	foreskin.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6016	foreskin.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6017	forexru.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6018	forexzig.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6019	forgetmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6020	formodapk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6021	fornow.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6022	forspam.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6023	forward.cat	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6024	fosil.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6025	foxja.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6026	foxtrotter.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6027	fr.cr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6028	fr.nf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6029	fr33mail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6030	fragolina2.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6031	frapmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6032	frappina.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6033	free-email.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6034	free-email.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6035	free-temp.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6036	freebabysittercam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6037	freeblackbootytube.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6038	freecat.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6039	freecustom.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6040	freedom4you.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6041	freedompop.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6042	freefattymovies.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6043	freehotmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6044	freeinbox.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6045	freelance-france.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6046	freeletter.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6047	freemail.ms	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6048	freemails.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6049	freemails.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6050	freemails.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6051	freemeil.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6052	freemeil.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6053	freemeil.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6054	freeml.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6055	freeplumpervideos.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6056	freerubli.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6057	freeschoolgirlvids.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6058	freesistercam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6059	freesourcecodes.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6060	freeteenbums.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6061	freetimer.online	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6062	freundin.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6063	friendlymail.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6064	front14.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6065	frwdmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6066	fsitip.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6067	ftp.sh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6068	ftpinc.ca	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6069	fuckedupload.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6070	fuckingduh.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6071	fuckme69.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6072	fucknloveme.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6073	fuckxxme.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6074	fudgerub.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6075	fudier.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6076	fuirio.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6077	fukaru.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6078	fukurou.ch	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6079	fullangle.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6080	fulvie.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6081	fumemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6082	fun64.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6083	fundapk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6084	funnycodesnippets.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6085	funnymail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6086	funteka.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6087	furzauflunge.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6088	futuramind.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6089	fuvk.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6090	fuvk.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6091	fuwa.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6092	fuwa.li	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6093	fuwamofu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6094	fuwari.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6095	fux0ringduh.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6096	fxnxs.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6097	fxtubes.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6098	fxzig.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6099	fyii.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6100	fynix.sbs	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6101	g14l71lb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6102	g1xmail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6103	g2xmail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6104	g3xmail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6105	g4hdrop.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6106	gafy.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6107	gage.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6108	galaxy.tv	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6109	gally.jp	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6110	gamail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6111	gamebcs.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6112	gamegregious.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6113	gamgling.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6114	garasikita.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6115	garbagecollector.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6116	garbagemail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6117	gardenscape.ca	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6118	garizo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6119	garliclife.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6120	garrymccooey.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6121	gassmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6122	gasuda.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6123	gav0.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6124	gawab.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6125	gaxetovemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6126	gbcmail.win	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6127	gbmail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6128	gcmail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6129	gddp2018.edu.vn	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6130	gdmail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6131	gedmail.win	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6132	geekforex.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6133	geew.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6134	gehensiemirnichtaufdensack.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6135	geldwaschmaschine.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6136	gelitik.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6137	genderfuck.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6138	genzmaile.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6139	genzotp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6140	geronra.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6141	geschent.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6142	get-mail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6143	get-mail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6144	get-mail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6145	get-mail.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6146	get.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6147	get1mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6148	get2mail.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6149	getairmail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6150	getairmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6151	getairmail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6152	getairmail.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6153	getairmail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6154	getairmail.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6155	geteit.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6156	getfun.men	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6157	getmailfree.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6158	getmails.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6159	getmule.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6160	getnada.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6161	getnada.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6162	getnowtoday.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6163	getonemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6164	getonemail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6165	getover.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6166	getsimpleemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6167	gett.icu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6168	gexik.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6169	ggmal.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6170	ggvk.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6171	ggvk.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6172	gholar.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6173	ghosttexter.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6174	giacmosuaviet.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6175	giaiphapmuasam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6176	giantmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6177	gifto12.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6178	gimme-cooki.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6179	gimpmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6180	ginzi.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6181	ginzi.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6182	ginzi.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6183	ginzi.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6184	ginzy.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6185	ginzy.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6186	giratex.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6187	girlfriend.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6188	girlmail.win	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6189	girlsindetention.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6190	girlsundertheinfluence.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6191	gishpuppy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6192	giveh2o.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6193	givememail.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6194	givmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6195	gixenmixen.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6196	glitch.sx	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6197	globalbizflow.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6198	globaltouron.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6199	glubex.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6200	glucosegrin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6201	gmal.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6202	gmatch.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6203	gmial.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6204	gmx1mail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6205	gmxmail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6206	gmxmail.win	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6207	gnctr-calgary.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6208	gng.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6209	gni8.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6210	go2usa.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6211	go2vpn.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6212	goatmail.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6213	godfare.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6214	goemailgo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6215	gold.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6216	golemico.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6217	gomail.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6218	gonida.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6219	gonida.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6220	gonida.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6221	goomail.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6222	goonby.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6223	goplaygame.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6224	gorillaswithdirtyarmpits.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6225	goround.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6226	gosarlar.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6227	gosuslugi-spravka.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6228	gothere.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6229	gotmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6230	gotmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6231	gotmail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6232	gowikibooks.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6233	gowikicampus.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6234	gowikicars.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6235	gowikifilms.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6236	gowikigames.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6237	gowikimusic.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6238	gowikinetwork.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6239	gowikitravel.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6240	gowikitv.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6241	grandmamail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6242	grandmasmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6243	grassdev.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6244	great-host.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6245	greencafe24.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6246	greendike.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6247	greenhousemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6248	greensloth.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6249	greggamel.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6250	greggamel.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6251	gregorsky.zone	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6252	gregorygamel.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6253	gregorygamel.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6254	grish.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6255	griuc.schule	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6256	grn.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6257	groupbuff.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6258	grr.la	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6259	gruene-no-thanks.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6260	grugrug.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6261	gruz-m.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6262	gs-arc.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6263	gsredcross.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6264	gsrv.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6265	gsxstring.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6266	gudanglowongan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6267	guerillamail.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6268	guerillamail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6269	guerillamail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6270	guerillamail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6271	guerillamail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6272	guerillamail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6273	guerillamailblock.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6274	guerrillamail.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6275	guerrillamail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6276	guerrillamail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6277	guerrillamail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6278	guerrillamail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6279	guerrillamail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6280	guerrillamailblock.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6281	gufum.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6282	gukox.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6283	gustr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6284	guysmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6285	gxemail.men	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6286	gynzi.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6287	gynzi.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6288	gynzy.at	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6289	gynzy.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6290	gynzy.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6291	gynzy.gr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6292	gynzy.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6293	gynzy.lt	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6294	gynzy.mobi	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6295	gynzy.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6296	gynzy.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6297	gynzy.sk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6298	gzb.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6299	h2beta.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6300	h8s.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6301	ha92.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6302	haben-wir.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6303	habenwir.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6304	habitue.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6305	hacccc.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6306	hackersquad.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6307	hackthatbit.ch	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6308	hahawrong.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6309	haida-edu.cn	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6310	hairs24.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6311	haltospam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6312	hamham.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6313	handrik.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6314	hangxomcuatoilatotoro.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6315	happy-new-year.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6316	happy2023year.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6317	happy9toy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6318	happydomik.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6319	harakirimail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6320	haren.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6321	haribu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6322	hartbot.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6323	hasanmail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6324	hat-geld.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6325	hatespam.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6326	hawrong.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6327	haydoo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6328	hazelnut4u.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6329	hazelnuts4u.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6330	hazmatshipping.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6331	hccmail.win	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6332	headstrong.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6333	healthforwomen.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6334	healxo.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6335	heathenhammer.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6336	heathenhero.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6337	hecat.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6338	heisei.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6339	hellodream.mobi	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6340	helloricky.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6341	helpinghandtaxcenter.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6342	helpjobs.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6343	heros3.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6344	herp.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6345	herpderp.nl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6346	hezll.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6347	hi2.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6348	hi5.si	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6349	hiddentragedy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6350	hidebox.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6351	hidebusiness.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6352	hidemail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6353	hidemail.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6354	hidemail.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6355	hidmail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6356	hidzz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6357	highbros.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6358	hihi.lol	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6359	hiltonvr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6360	himail.online	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6361	hmail.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6362	hmamail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6363	hmh.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6364	hoanggiaanh.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6365	hoanglong.tech	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6366	hochsitze.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6367	hola.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6368	holio.day	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6369	holl.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6370	honeys.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6371	honor-8.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6372	hooooooo.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6373	hopemail.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6374	horizonspost.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6375	hornyalwary.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6376	host1s.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6377	hostcalls.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6378	hostguru.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6379	hostingmail.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6380	hostlaba.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6381	hot-mail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6382	hot-mail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6383	hot-mail.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6384	hot-mail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6385	hot-mail.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6386	hotmai.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6387	hotmailproduct.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6388	hotmial.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6389	hotpop.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6390	hotprice.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6391	hotsoup.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6392	housat.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6393	hpari.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6394	hpc.tw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6395	hs.vc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6396	hsmw.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6397	ht.cx	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6398	hthlm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6399	httpsgreenwichmeantime.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6400	huangniu8.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6401	huizk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6402	hukkmu.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6403	hulapla.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6404	humaility.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6405	hungpackage.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6406	hunnur.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6407	hushmail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6408	huskion.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6409	hvastudiesucces.nl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6410	hwsye.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6411	hxopi.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6412	hxopi.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6413	hypenated-domain.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6414	i-dork.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6415	i2pmail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6416	i6.cloudns.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6417	iaoss.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6418	ibnuh.bz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6419	ibolinva.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6420	icantbelieveineedtoexplainthisshit.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6421	icemail.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6422	ich-essen-fleisch.bio	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6423	ichigo.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6424	icidroit.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6425	iconmal.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6426	icx.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6427	icx.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6428	icznn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6429	ideuse.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6430	idf.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6431	idfd.live	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6432	idx4.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6433	idxue.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6434	ieatspam.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6435	ieatspam.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6436	ieh-mail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6437	iencm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6438	iffymedia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6439	ifoxdd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6440	ige.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6441	igg.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6442	ignoremail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6443	ihateyoualot.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6444	ihazspam.ca	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6445	iheartspam.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6446	ikbenspamvrij.nl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6447	ikewe.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6448	ikomail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6449	ikuromi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6450	illistnoise.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6451	illubd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6452	ilovespam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6453	im5z.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6454	imail.edu.vn	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6455	imail1.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6456	imails.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6457	imailt.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6458	imgof.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6459	imgv.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6460	immo-gerance.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6461	imnart.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6462	imperialcnk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6463	imstations.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6464	imul.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6465	in-ulm.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6466	in2reach.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6467	inactivemachine.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6468	inbax.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6469	inbound.plus	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6470	inbox.si	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6471	inbox2.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6472	inboxalias.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6473	inboxbear.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6474	inboxclean.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6475	inboxclean.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6476	inboxdesign.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6477	inboxed.im	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6478	inboxed.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6479	inboxkitten.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6480	inboxnow.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6481	inboxnow.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6482	inboxorigin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6483	inboxproxy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6484	inboxstore.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6485	inclick.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6486	inclusiveprogress.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6487	incognitomail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6488	incognitomail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6489	incognitomail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6490	incq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6491	ind.st	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6492	indieclad.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6493	indigobook.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6494	indirect.ws	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6495	indomaed.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6496	indomina.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6497	indoserver.stream	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6498	indosukses.press	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6499	ineec.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6500	infocom.zp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6501	infos.st	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6502	inggo.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6503	inkiny.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6504	inkomail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6505	inmynetwork.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6506	inoutmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6507	inoutmail.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6508	inoutmail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6509	inoutmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6510	inpwa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6511	insanony.art	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6512	insanony.one	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6513	insanony.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6514	insanumingeniumhomebrew.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6515	insgrmail.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6516	inshuan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6517	insorg-mail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6518	instaddr.ch	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6519	instaddr.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6520	instaddr.win	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6521	instance-email.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6522	instant-mail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6523	instantblingmail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6524	instantemailaddress.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6525	instantletter.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6526	instantmail.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6527	instmail.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6528	instrete.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6529	intady.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6530	internet-v-stavropole.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6531	internetkeno.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6532	internetoftags.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6533	interstats.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6534	intersteller.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6535	intobx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6536	intopwa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6537	intopwa.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6538	intopwa.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6539	introex.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6540	investore.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6541	ionq.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6542	iotf.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6543	iozak.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6544	ip4.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6545	ip6.li	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6546	ip6.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6547	ipoo.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6548	ippandansei.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6549	ipsur.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6550	ipxwan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6551	irabops.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6552	iralborz.bid	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6553	irc.so	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6554	iridales.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6555	irish2me.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6556	irishspringrealty.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6557	iroid.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6558	ironiebehindert.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6559	irssi.tv	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6560	is.af	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6561	isdaq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6562	ishop2k.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6563	ismartsense.online	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6564	isosq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6565	ispeedtest.digital	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6566	ist-hier.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6567	istii.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6568	isukrainestillacountry.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6569	it7.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6570	italy-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6571	itaolo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6572	itcompu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6573	itfast.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6574	itsedit.click	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6575	itsjiff.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6576	itunesgiftcodegenerator.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6577	iuanhoi.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6578	iubridge.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6579	iuemail.men	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6580	iwatermail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6581	iwi.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6582	ixaks.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6583	ixhale.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6584	ixx.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6585	iysqv.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6586	j-p.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6587	jafps.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6588	jaga.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6589	jailbreakeverything.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6590	jaipas.lu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6591	jajxz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6592	jakemsr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6593	janproz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6594	japnc.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6595	jaqis.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6596	jasonbella.online	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6597	javadmin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6598	jdmadventures.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6599	jdz.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6600	je-recycle.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6601	jellow.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6602	jellyrolls.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6603	jeoce.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6604	jet-renovation.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6605	jetable.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6606	jetable.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6607	jetable.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6608	jetable.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6609	ji5.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6610	ji6.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6611	ji7.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6612	jincer.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6613	jiooq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6614	jioso.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6615	jjj.ee	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6616	jjk.app	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6617	jkotypc.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6618	jmail.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6619	jmail.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6620	jnxjn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6621	jobbikszimpatizans.hu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6622	jobbrett.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6623	jobposts.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6624	jobs-to-be-done.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6625	joelpet.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6626	joetestalot.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6627	jofuso.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6628	jopho.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6629	joseihorumon.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6630	josse.ltd	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6631	jourrapide.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6632	jp-ml.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6633	jpco.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6634	jsrsolutions.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6635	jumonji.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6636	jungkamushukum.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6637	junk.to	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6638	junk1e.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6639	junkmail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6640	junkmail.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6641	just-email.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6642	justemail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6643	juyouxi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6644	jwork.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6645	jxpomup.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6646	kabamail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6647	kademen.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6648	kadokawa.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6649	kadokawa.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6650	kadokawa.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6651	kadokawa.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6652	kadokawa.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6653	kaengu.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6654	kagi.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6655	kakadua.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6656	kakslsie.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6657	kalapi.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6658	kamen-market.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6659	kamsg.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6660	kaovo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6661	kappala.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6662	kara-turk.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6663	karatraman.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6664	kariplan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6665	karta-kykyruza.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6666	kartvelo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6667	kasmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6668	kaspop.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6669	katztube.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6670	kazelink.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6671	kbox.li	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6672	kcoporation.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6673	kcrw.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6674	kd2.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6675	keepmymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6676	kein.date	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6677	keinhirn.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6678	keipino.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6679	kekita.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6680	kelenson.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6681	kellychibale-researchgroup-uct.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6682	kemptvillebaseball.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6683	kenfern.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6684	kerotu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6685	kiani.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6686	kidaroa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6687	killmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6688	killmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6689	killyourtime.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6690	kimdyn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6691	kimsdisk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6692	kinda.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6693	kindamail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6694	kingsq.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6695	kino-100.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6696	kiois.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6697	kismail.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6698	kisoq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6699	kisstwink.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6700	kitnastar.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6701	kjkszpjcompany.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6702	kkmail.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6703	kkoup.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6704	kksm.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6705	klassmaster.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6706	klassmaster.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6707	klick-tipp.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6708	klipschx12.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6709	kloap.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6710	klovenode.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6711	kludgemush.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6712	klzlk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6713	kmail.li	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6714	kmail.live	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6715	kmhow.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6716	knickerbockerban.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6717	knmcadibav.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6718	knol-power.nl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6719	kobrandly.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6720	kodpan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6721	kokalo.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6722	koletter.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6723	kommunity.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6724	kon42.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6725	konican.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6726	konultant-jurist.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6727	kook.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6728	kopagas.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6729	kopaka.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6730	korona-nedvizhimosti.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6731	koshu.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6732	kosmetik-obatkuat.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6733	kostenlosemailadresse.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6734	koszmail.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6735	kpay.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6736	kpooa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6737	kpost.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6738	krd.ag	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6739	kro.kr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6740	krsw.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6741	kruay.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6742	krypton.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6743	ksmtrck.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6744	kuhrap.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6745	kuku.lu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6746	kulmeo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6747	kulturbetrieb.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6748	kumli.racing	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6749	kurzepost.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6750	kutakbisajauhjauh.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6751	kvhrr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6752	kvhrs.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6753	kvhrw.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6754	kwift.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6755	kwilco.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6756	kwtest.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6757	kyal.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6758	kyois.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6759	kyriog.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6760	kzccv.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6761	l-c-a.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6762	l33r.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6763	l6factors.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6764	laafd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6765	labetteraverouge.at	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6766	labworld.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6767	lacedmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6768	lackmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6769	lackmail.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6770	lacto.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6771	lags.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6772	lain.ch	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6773	lak.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6774	lakelivingstonrealestate.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6775	lakqs.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6776	lamasticots.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6777	lambsauce.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6778	landmail.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6779	laoeq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6780	larisia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6781	larland.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6782	lashyd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6783	last-chance.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6784	laste.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6785	lastmail.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6786	lastmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6787	lawlita.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6788	laxex.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6789	laxex.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6790	laxiw.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6791	laymro.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6792	lazyinbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6793	lazyinbox.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6794	ldaho.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6795	ldop.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6796	ldtp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6797	le-tim.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6798	lee.mx	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6799	leechchannel.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6800	leeching.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6801	leetmail.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6802	legalrc.loan	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6803	lellno.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6804	lenovog4.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6805	lerany.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6806	lerbhe.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6807	lerch.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6808	lero3.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6809	lesobprovermail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6810	letterhaven.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6811	letterprotect.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6812	lettersboxmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6813	letthemeatspam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6814	lez.se	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6815	lgxscreen.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6816	lhsdv.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6817	liamcyrus.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6818	lifebyfood.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6819	lifetimefriends.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6820	lifetotech.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6821	ligsb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6822	lillemap.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6823	lilo.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6824	lilspam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6825	lindenbaumjapan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6826	link2mail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6827	linkedintuts2016.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6828	linlshe.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6829	linshiyou.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6830	linshiyouxiang.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6831	linuxmail.so	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6832	liocbrco.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6833	lista.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6834	litedrop.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6835	liveradio.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6836	lizery.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6837	lkgn.se	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6838	llogin.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6839	loadby.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6840	loan101.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6841	loaoa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6842	loapq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6843	locanto1.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6844	locantofuck.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6845	locantowsite.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6846	locomodev.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6847	login-email.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6848	login-email.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6849	login-email.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6850	login-email.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6851	logsmarter.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6852	logular.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6853	loh.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6854	loin.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6855	lolfreak.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6856	lolmail.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6857	lookugly.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6858	lordsofts.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6859	lortemail.dk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6860	losemymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6861	lovemeet.faith	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6862	lovemeleaveme.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6863	lpfmgmtltd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6864	lr7.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6865	lr78.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6866	lroid.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6867	lru.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6868	ls-server.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6869	lsaar.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6870	lsyx24.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6871	luckymail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6872	lukecarriere.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6873	lukemail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6874	lukop.dk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6875	lunor.cfd	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6876	lushosa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6877	luv2.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6878	lydir.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6879	lyfestylecreditsolutions.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6880	lyft.live	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6881	lynex.sbs	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6882	lynwise.shop	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6883	lyricspad.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6884	lzoaq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6885	m21.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6886	m4ilweb.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6887	maboard.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6888	mabox.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6889	mac-24.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6890	machen-wir.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6891	macr2.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6892	macromaid.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6893	macromice.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6894	magamail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6895	magbit.food	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6896	maggotymeat.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6897	magicbox.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6898	magim.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6899	magspam.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6900	maidlow.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6901	mail-card.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6902	mail-easy.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6903	mail-filter.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6904	mail-help.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6905	mail-hosting.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6906	mail-hub.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6907	mail-now.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6908	mail-owl.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6909	mail-share.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6910	mail-temporaire.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6911	mail-temporaire.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6912	mail-tester.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6913	mail.by	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6914	mail.wtf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6915	mail0.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6916	mail1.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6917	mail10m.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6918	mail114.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6919	mail1a.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6920	mail1web.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6921	mail21.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6922	mail22.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6923	mail2rss.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6924	mail333.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6925	mail4.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6926	mail4trash.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6927	mail666.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6928	mail7.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6929	mail707.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6930	mail72.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6931	mailadresi.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6932	mailapp.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6933	mailapril.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6934	mailback.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6935	mailbai.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6936	mailbali.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6937	mailbidon.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6938	mailbiscuit.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6939	mailbiz.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6940	mailblocks.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6941	mailbox.in.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6942	mailbox.zip	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6943	mailbox49.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6944	mailbox52.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6945	mailbox80.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6946	mailbox82.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6947	mailbox87.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6948	mailbox92.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6949	mailboxify.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6950	mailboxify.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6951	mailboxly.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6952	mailboxly.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6953	mailboxy.fun	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6954	mailboxy.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6955	mailboxy.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6956	mailbucket.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6957	mailcat.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6958	mailcatch.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6959	mailchop.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6960	mailcker.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6961	maildax.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6962	mailde.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6963	mailde.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6964	maildrop.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6965	maildrop.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6966	maildrop.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6967	maildrop.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6968	maildrop.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6969	maildu.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6970	maildx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6971	maileater.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6972	mailed.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6973	mailed.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6974	maileimer.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6975	maileme101.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6976	mailers.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6977	mailexpire.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6978	mailf5.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6979	mailfa.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6980	mailfall.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6981	mailfast.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6982	mailfirst.icu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6983	mailforspam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6984	mailfree.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6985	mailfree.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6986	mailfree.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6987	mailfreeonline.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6988	mailfs.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6989	mailguard.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6990	mailgutter.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6991	mailhazard.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6992	mailhazard.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6993	mailhex.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6994	mailhub.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6995	mailhz.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6996	mailimate.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6997	mailin8r.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6998	mailinatar.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
6999	mailinater.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7000	mailinator.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7001	mailinator.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7002	mailinator.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7003	mailinator.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7004	mailinator.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7005	mailinator.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7006	mailinator.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7007	mailinator0.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7008	mailinator1.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7009	mailinator2.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7010	mailinator2.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7011	mailinator3.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7012	mailinator4.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7013	mailinator5.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7014	mailinator6.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7015	mailinator7.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7016	mailinator8.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7017	mailinator9.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7018	mailincubator.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7019	mailisia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7020	mailismagic.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7021	mailita.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7022	mailjunk.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7023	mailjunk.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7024	mailjunk.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7025	mailjunk.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7026	mailjunk.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7027	mailmagnet.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7028	mailmate.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7029	mailmaxy.one	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7030	mailmay.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7031	mailme.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7032	mailme.ir	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7033	mailme.lv	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7034	mailme24.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7035	mailmenot.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7036	mailmetrash.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7037	mailmoat.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7038	mailmoth.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7039	mailms.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7040	mailna.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7041	mailna.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7042	mailna.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7043	mailna.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7044	mailnada.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7045	mailnada.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7046	mailnator.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7047	mailnesia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7048	mailnull.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7049	mailnuo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7050	mailonaut.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7051	mailorc.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7052	mailorg.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7053	mailosaur.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7054	mailox.fun	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7055	mailp.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7056	mailpick.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7057	mailpluss.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7058	mailpooch.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7059	mailpoof.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7060	mailpress.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7061	mailpro.lat	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7062	mailpro.live	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7063	mailproxsy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7064	mailpull.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7065	mailquack.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7066	mailrock.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7067	mailsac.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7068	mailscrap.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7069	mailseal.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7070	mailshan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7071	mailshell.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7072	mailshiv.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7073	mailshou.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7074	mailsiphon.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7075	mailslapping.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7076	mailslite.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7077	mailsucker.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7078	mailt.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7079	mailt.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7080	mailtechx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7081	mailtemp.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7082	mailtemporaire.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7083	mailtemporaire.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7084	mailto.plus	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7085	mailtome.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7086	mailtothis.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7087	mailtraps.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7088	mailtrash.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7089	mailtrix.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7090	mailtv.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7091	mailtv.tv	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7092	mailuniverse.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7093	mailw.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7094	mailzi.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7095	mailzilla.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7096	mailzilla.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7097	mailzy.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7098	mainerfolg.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7099	mainkask.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7100	makemenaughty.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7101	makemetheking.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7102	malahov.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7103	malayalamdtp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7104	malioter.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7105	mama3.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7106	mamulenok.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7107	mandraghen.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7108	manifestgenerator.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7109	mannawo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7110	mansiondev.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7111	manybrain.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7112	mark-compressoren.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7113	marketlink.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7114	markmurfin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7115	mask03.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7116	maskmy.id	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7117	masonline.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7118	maswae.world	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7119	matamuasu.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7120	matchpol.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7121	matmayer.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7122	matra.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7123	max-mail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7124	maxturns.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7125	mbox.re	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7126	mbx.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7127	mc-fly.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7128	mcache.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7129	mciek.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7130	mdhc.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7131	mdz.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7132	meantinc.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7133	mebelnu.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7134	mechanicalresumes.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7135	mechanicspedia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7136	medkabinet-uzi.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7137	meepsheep.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7138	megasend.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7139	mehr-bitcoin.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7140	meidecn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7141	meinspamschutz.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7142	meltedbrownies.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7143	meltmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7144	meltp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7145	memsg.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7146	mentonit.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7147	mepost.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7148	merepost.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7149	merry.pink	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7150	meruado.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7151	messagebeamer.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7152	messwiththebestdielikethe.rest	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7153	metadownload.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7154	metaintern.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7155	metalunits.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7156	mexvat.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7157	mezimages.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7158	mfsa.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7159	mfsa.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7160	mfunza.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7161	mhzayt.online	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7162	miaferrari.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7163	miauj.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7164	midcoastcustoms.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7165	midcoastcustoms.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7166	midcoastsolutions.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7167	midcoastsolutions.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7168	midiharmonica.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7169	midlertidig.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7170	midlertidig.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7171	midlertidig.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7172	mierdamail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7173	migmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7174	migmail.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7175	migumail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7176	mihep.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7177	miistermail.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7178	mijnhva.nl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7179	minefieldmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7180	minimail.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7181	ministry-of-silly-walks.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7182	minsmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7183	mintemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7184	mirai.re	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7185	misterpinball.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7186	miucce.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7187	miwacle.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7188	mixzu.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7189	mji.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7190	mjj.edu.ge	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7191	mjukglass.nu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7192	mkpfilm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7193	mkzaso.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7194	ml8.ca	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7195	mlanm.online	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7196	mliok.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7197	mm.my	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7198	mm5.se	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7199	mnode.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7200	moakt.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7201	moakt.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7202	moakt.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7203	moakt.ws	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7204	mobileninja.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7205	mobilevpn.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7206	moburl.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7207	mockmyid.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7208	modirosa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7209	moeri.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7210	mofu.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7211	mohmal.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7212	mohmal.im	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7213	mohmal.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7214	mohmal.tech	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7215	moimoi.re	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7216	molms.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7217	momentics.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7218	monachat.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7219	monadi.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7220	monchu.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7221	moneypipe.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7222	mongrec.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7223	monumentmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7224	moolee.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7225	moonapps.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7226	moonwake.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7227	moot.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7228	moreawesomethanyou.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7229	moreorcs.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7230	morriesworld.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7231	morsin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7232	moruzza.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7233	motique.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7234	mountainregionallibrary.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7235	mowline.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7236	mox.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7237	moy-elektrik.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7238	moza.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7239	mozej.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7240	mp-j.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7241	mp3oxi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7242	mr24.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7243	mrotzis.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7244	mrvpm.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7245	mrvpt.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7246	msarra.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7247	msgos.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7248	mspeciosa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7249	msrc.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7250	msssg.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7251	mswork.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7252	msxd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7253	mt2009.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7254	mt2014.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7255	mt2015.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7256	mtmdev.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7257	muadaingan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7258	muathegame.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7259	muchomail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7260	mucincanon.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7261	muehlacker.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7262	muell.icu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7263	muell.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7264	muell.monster	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7265	muell.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7266	muellemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7267	muellmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7268	munik.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7269	munoubengoshi.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7270	musiccode.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7271	mutant.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7272	mvpmedix.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7273	mvrht.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7274	mvrht.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7275	mwarner.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7276	mxclip.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7277	mxfuel.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7278	mxvia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7279	my-pomsies.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7280	my-teddyy.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7281	my10minutemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7282	mybitti.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7283	mycleaninbox.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7284	mycorneroftheinter.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7285	myde.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7286	mydefipet.live	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7287	mydemo.equipment	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7288	myecho.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7289	myemailboxy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7290	myfxspot.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7291	mygeoweb.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7292	myindohome.services	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7293	myinfoinc.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7294	myinterserver.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7295	mykickassideas.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7296	myletters.online	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7297	mymail-in.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7298	mymail90.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7299	mymailoasis.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7300	mymaily.lol	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7301	mynes.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7302	mynetstore.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7303	myopang.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7304	mypacks.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7305	mypartyclip.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7306	myphantomemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7307	mysamp.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7308	myspaceinc.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7309	myspaceinc.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7310	myspaceinc.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7311	myspacepimpedup.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7312	myspamless.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7313	mystvpn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7314	mysugartime.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7315	mytemp.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7316	mytempemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7317	mytempmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7318	mytrashmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7319	mywarnernet.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7320	myweblaw.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7321	mywrld.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7322	mywrld.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7323	myzx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7324	mzico.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7325	n1nja.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7326	na-cat.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7327	naah.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7328	naah.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7329	nabaxox.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7330	nabuma.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7331	nada.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7332	nada.ltd	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7333	nagi.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7334	naka.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7335	nakedtruth.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7336	namewok.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7337	nanonym.ch	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7338	naslazhdai.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7339	nationalgardeningclub.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7340	navalcadets.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7341	nawmin.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7342	naymedia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7343	nbmbb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7344	nbzmr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7345	negated.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7346	neghtlefi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7347	neko2.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7348	nekochan.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7349	nekosan.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7350	neomailbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7351	neotlozhniy-zaim.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7352	nepwk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7353	nervmich.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7354	nervtmich.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7355	net1mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7356	netcom.ws	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7357	netfxd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7358	netmails.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7359	netmails.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7360	netn.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7361	netricity.nl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7362	netris.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7363	netviewer-france.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7364	netzidiot.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7365	nevermail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7366	newbpotato.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7367	newfilm24.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7368	newideasfornewpeople.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7369	newmail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7370	next.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7371	nextmail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7372	nextstopvalhalla.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7373	nextsuns.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7374	nezdiro.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7375	nezid.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7376	nezumi.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7377	nezzart.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7378	nfast.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7379	nghienplus.io.vn	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7380	nguyenusedcars.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7381	nh3.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7382	nhmi1.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7383	nhoopmail.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7384	nice-4u.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7385	nicemail.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7386	nick-ao.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7387	nicknassar.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7388	nincsmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7389	nincsmail.hu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7390	niseko.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7391	niwl.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7392	nm123.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7393	nm7.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7394	nmail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7395	nnh.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7396	nnot.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7397	nnoway.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7398	no-spam.ws	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7399	no-trash.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7400	no-ux.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7401	noblepioneer.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7402	nobugmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7403	nobulk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7404	nobuma.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7405	noclickemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7406	nocp.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7407	nocp.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7408	nodezine.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7409	nogmailspam.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7410	noicd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7411	nokdot.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7412	nokiamail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7413	nolemail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7414	nolettersbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7415	nomail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7416	nomail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7417	nomail.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7418	nomail2me.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7419	nomorespamemails.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7420	nongnue.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7421	nonspam.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7422	nonspammer.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7423	nonze.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7424	noopmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7425	noref.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7426	noreply.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7427	nori24.tv	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7428	norseforce.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7429	norwegischlernen.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7430	nospam.today	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7431	nospam4.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7432	nospamfor.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7433	nospamthanks.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7434	notboxletters.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7435	nothingtoseehere.ca	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7436	notif.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7437	notipr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7438	notlettersmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7439	notmailinator.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7440	notrnailinator.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7441	notsharingmy.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7442	now.im	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7443	nowhere.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7444	nowmymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7445	nowmymail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7446	nproxi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7447	nqmo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7448	nrehi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7449	ns01.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7450	nsvpn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7451	nthrl.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7452	ntlhelp.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7453	nubescontrol.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7454	nullbox.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7455	nuox.eu.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7456	nurfuerspam.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7457	nut.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7458	nutpa.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7459	nuts2trade.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7460	nvhrw.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7461	nwldx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7462	nwytg.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7463	nwytg.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7464	ny7.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7465	nyasan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7466	nypato.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7467	nyrmusic.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7468	o2stk.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7469	o7i.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7470	oakon.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7471	oalsp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7472	obfusko.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7473	objectmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7474	obobbo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7475	oborudovanieizturcii.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7476	obxpestcontrol.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7477	octovie.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7478	odaymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7479	odeask.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7480	odem.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7481	odnorazovoe.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7482	oepia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7483	oerpub.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7484	ofanda.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7485	offshore-proxies.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7486	ofisher.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7487	ogrencikredisi.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7488	ohaaa.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7489	ohi.tw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7490	ohm.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7491	oida.icu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7492	oing.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7493	okclprojects.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7494	okhko.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7495	okinawa.li	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7496	okrent.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7497	oky.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7498	okzk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7499	olimp-case.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7500	oliviadiffuser.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7501	oloh.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7502	oloh.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7503	olypmall.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7504	omail.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7505	omfg.run	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7506	omnievents.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7507	omtecha.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7508	one-mail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7509	one-ml.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7510	one-sec-mail.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7511	one-time.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7512	one2mail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7513	onekisspresave.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7514	onelettersmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7515	onemail.host	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7516	oneoffemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7517	oneoffmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7518	onetm-ml.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7519	onetm.jp	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7520	onewaymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7521	onheb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7522	onionred.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7523	onlatedotcom.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7524	online.ms	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7525	onlineidea.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7526	onlyapp.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7527	onqin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7528	ontasa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7529	ontyne.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7530	oohioo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7531	oolus.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7532	oonies-shoprus.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7533	oooooooo.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7534	oopi.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7535	oosln.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7536	oovk.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7537	oovk.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7538	opayq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7539	opemails.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7540	openavz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7541	opendns.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7542	openmail.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7543	opentrash.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7544	opmmedia.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7545	opp24.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7546	optimaweb.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7547	optivex.cfd	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7548	opwebw.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7549	oranek.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7550	ordinaryamerican.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7551	ordite.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7552	oreidresume.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7553	orgmbx.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7554	oroki.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7555	oronny.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7556	orsbap.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7557	ortogenmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7558	oshietechan.link	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7559	ostinmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7560	osxofulk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7561	otherinbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7562	otmail.jp	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7563	ourklips.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7564	ourpreviewdomain.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7565	outlawspam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7566	outlook.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7567	outmail.win	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7568	ovbest.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7569	ovomail.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7570	ovpn.to	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7571	owleyes.ch	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7572	owlpic.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7573	ownsyou.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7574	owube.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7575	oxfo.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7576	oxmail.homes	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7577	oxopoha.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7578	ozatvn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7579	ozm.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7580	ozyl.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7581	p-banlis.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7582	p33.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7583	p71ce1m.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7584	pa9e.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7585	pachilly.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7586	packiu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7587	pagamenti.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7588	paharpurmim.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7589	pakadebu.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7590	pamaweb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7591	pancakemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7592	papierkorb.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7593	paplease.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7594	para2019.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7595	parlimentpetitioner.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7596	pastebitch.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7597	pastryofistanbul.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7598	patonce.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7599	pavilionx2.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7600	payperex2.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7601	payspun.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7602	pe.hu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7603	peakinbox.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7604	pecinan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7605	pecinan.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7606	pecinan.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7607	penisgoes.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7608	penoto.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7609	pepbot.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7610	percyfx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7611	pertera.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7612	peterdethier.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7613	petloca.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7614	petrzilka.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7615	pewpewpewpew.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7616	pflege-schoene-haut.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7617	pfui.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7618	phamay.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7619	phone-elkey.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7620	photo-impact.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7621	photomark.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7622	phyones.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7623	physcroenmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7624	pi.vu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7625	piaa.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7626	pig.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7627	pigeonprotocol.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7628	pii.at	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7629	piki.si	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7630	pimpedupmyspace.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7631	pinehill-seattle.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7632	pingddns.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7633	pingir.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7634	pipemail.space	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7635	pisls.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7636	pitaniezdorovie.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7637	pitiful.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7638	pivo-bar.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7639	pixdd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7640	pixelgagnant.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7641	pixiil.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7642	pizu.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7643	pizu.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7644	pizzajunk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7645	pjjkp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7646	placebomail10.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7647	pleasenoham.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7648	plexfirm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7649	plexolan.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7650	plhk.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7651	ploae.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7652	ploki.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7653	ploncy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7654	plw.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7655	pmail.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7656	pngrise.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7657	poehali-otdihat.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7658	pofmagic.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7659	pojok.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7660	pokemail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7661	pokiemobile.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7662	polarkingxx.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7663	politikerclub.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7664	polkaroad.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7665	polyfaust.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7666	ponp.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7667	pooae.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7668	poofy.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7669	pookmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7670	poopiebutt.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7671	popcornfarm7.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7672	popcornfly.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7673	popesodomy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7674	popgx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7675	poplk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7676	porjoton.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7677	porsh.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7678	posdz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7679	posta.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7680	postacin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7681	postbx.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7682	postbx.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7683	postonline.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7684	poubelle-du.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7685	poutineyourface.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7686	powered.name	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7687	powerencry.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7688	powlearn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7689	pox2.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7690	pp7rvv.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7691	ppetw.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7692	pptrvv.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7693	pqoia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7694	pratikmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7695	pratikmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7696	pratikmail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7697	prazdnik-37.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7698	prc.cx	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7699	predatorrat.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7700	predatorrat.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7701	predatorrat.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7702	predatorrat.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7703	predatorrat.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7704	premium-mail.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7705	pricegh.fun	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7706	pride-worldwi.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7707	primabananen.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7708	prin.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7709	printz.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7710	privacy-mail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7711	privacy.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7712	privacyshield.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7713	privatdemail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7714	privmail.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7715	privy-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7716	privy-mail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7717	privymail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7718	priyo-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7719	priyo.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7720	priyoemail.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7721	priyomail.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7722	priyomail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7723	priyomail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7724	priyomail.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7725	priyor.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7726	priyp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7727	pro-tag.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7728	pro5g.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7729	procrackers.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7730	profast.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7731	prohade.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7732	prohisi.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7733	projectcl.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7734	promailt.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7735	proprietativalcea.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7736	propscore.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7737	protempmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7738	prout.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7739	proxy-gateway.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7740	proxymail.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7741	proxyparking.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7742	prtnx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7743	prtshr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7744	prtz.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7745	psh.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7746	psles.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7747	psnator.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7748	psoxs.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7749	ptct.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7750	ptsculure.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7751	puglieisi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7752	puji.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7753	punkass.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7754	punkproof.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7755	puppetmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7756	purcell.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7757	purelogistics.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7758	pursip.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7759	pusmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7760	put2.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7761	puttanamaiala.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7762	putthisinyourspamdatabase.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7763	pwpwa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7764	pwrby.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7765	pyskillsgame.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7766	qabq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7767	qacmjeq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7768	qasti.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7769	qbfree.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7770	qc.to	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7771	qejjyl.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7772	qibl.at	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7773	qiott.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7774	qipmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7775	qiq.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7776	qisdo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7777	qisoa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7778	qmrbe.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7779	qodiq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7780	qoika.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7781	qopow.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7782	qq.my	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7783	qsl.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7784	qtum-ico.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7785	quadrafit.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7786	questtechsystems.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7787	quick-mail.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7788	quickemail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7789	quickinbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7790	quickmail.nl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7791	quicksend.ch	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7792	quillet.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7793	quipas.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7794	ququb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7795	qvy.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7796	qwickmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7797	qzueos.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7798	r4nd0m.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7799	ra3.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7800	rabin.ca	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7801	rabiot.reisen	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7802	rabitex.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7803	racaho.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7804	rackabzar.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7805	rael.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7806	raetp9.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7807	rainbowly.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7808	raketenmann.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7809	raleigh-construction.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7810	ramcen.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7811	ramenmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7812	ramin200.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7813	ramizan.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7814	rancidhome.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7815	randomail.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7816	randomail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7817	rapt.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7818	raqid.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7819	rax.la	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7820	raxtest.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7821	razemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7822	razuz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7823	rbb.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7824	rcasd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7825	rcpt.at	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7826	rdklcrv.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7827	re-gister.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7828	reality-concept.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7829	reallymymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7830	realmka.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7831	realquickemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7832	realtyalerts.ca	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7833	rebates.stream	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7834	receiveee.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7835	recipeforfailure.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7836	recode.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7837	reconmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7838	recyclemail.dk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7839	redfeathercrow.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7840	reftoken.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7841	regapts.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7842	regbypass.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7843	regspaces.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7844	reimondo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7845	rejectmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7846	rejo.technology	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7847	rekaer.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7848	reliable-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7849	remail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7850	remail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7851	remarkable.rocks	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7852	remote.li	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7853	rentaen.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7854	renydox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7855	replyloop.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7856	reptilegenetics.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7857	resgedvgfed.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7858	reusable.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7985	sexforswingers.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7859	revolvingdoorhoax.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7860	rezato.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7861	rf.gd	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7862	rfc822.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7863	rhyta.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7864	richfinances.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7865	riddermark.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7866	rifkian.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7867	rimshacooking.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7868	rinseart.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7869	rippb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7870	risingsuntouch.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7871	riski.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7872	risu.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7873	rklips.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7874	rkomo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7875	rm2rf.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7876	rma.ec	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7877	rmqkr.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7878	rnailinator.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7879	ro.lt	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7880	robertspcrepair.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7881	roborena.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7882	robot-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7883	roguemaster.dev	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7884	rollindo.agency	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7885	ronete.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7886	ronnierage.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7887	rootfest.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7888	rosebearmylove.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7889	rotaniliam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7890	rotomails.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7891	rotomails.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7892	rover.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7893	rowe-solutions.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7894	roweryo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7895	royal.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7896	royaldoodles.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7897	royalmarket.life	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7898	royandk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7899	rppkn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7900	rr.nu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7901	rsvhr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7902	rteet.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7903	rtrtr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7904	rtskiya.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7905	rudymail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7906	rumgel.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7907	runi.ca	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7908	rupayamail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7909	ruru.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7910	rustydoor.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7911	rustyload.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7912	ruu.kr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7913	rvb.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7914	rwstatus.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7915	ryteto.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7916	ryyr.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7917	ryyr.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7918	s0ny.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7919	s33db0x.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7920	sabrestlouis.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7921	sackboii.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7922	saeoil.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7923	safaat.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7924	safermail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7925	safersignup.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7926	safetymail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7927	safetypost.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7928	saharanightstempe.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7929	sailmail.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7930	saleis.live	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7931	salmeow.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7932	samsclass.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7933	sandcars.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7934	sandelf.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7935	sandwhichvideo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7936	sanfinder.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7937	sanim.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7938	sanstr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7939	sast.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7940	satisfyme.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7941	satukosong.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7942	sausen.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7943	savests.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7944	say0.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7945	saynotospams.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7946	scatmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7947	scay.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7948	schachrol.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7949	schafmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7950	schmeissweg.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7951	schrott-email.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7952	scrsot.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7953	sd3.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7954	sdvft.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7955	sdvgeft.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7956	sdvrecft.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7957	sebbcn.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7958	secmail.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7959	secretemail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7960	secure-mail.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7961	secure-mail.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7962	secured-link.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7963	securehost.com.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7964	seedspeed.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7965	seekapps.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7966	seekjobs4u.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7967	sehier.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7968	sejaa.lv	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7969	selfdestructingmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7970	selfdestructingmail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7971	send22u.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7972	send4.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7973	sendapp.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7974	sendfree.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7975	sendingspecialflyers.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7976	sendnow.win	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7977	sendspamhere.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7978	senseless-entertainment.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7979	seosnaps.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7980	seqerc.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7981	server.ms	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7982	servicee.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7983	services391.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7984	servicetr.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7986	sexical.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7987	sexyalwasmi.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7988	sfolkar.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7989	sgatra.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7990	shadap.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7991	shalar.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7992	sharedmailbox.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7993	sharkfaces.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7994	sharklasers.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7995	shchiba.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7996	sheinup.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7997	sheryli.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7998	shhmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
7999	shhuut.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8000	shieldedmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8001	shieldemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8002	shiftmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8003	shipfromto.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8004	shiphazmat.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8005	shipping-regulations.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8006	shippingterms.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8007	shitaway.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8008	shitmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8009	shitmail.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8010	shitmail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8011	shmeriously.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8012	shopxda.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8013	shortmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8014	shotmail.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8015	showslow.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8016	shrib.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8017	shut.name	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8018	shut.ws	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8019	siberpay.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8020	sicmg.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8021	sidelka-mytischi.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8022	sidement.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8023	siftportal.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8024	sify.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8025	signalxp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8026	sika3.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8027	sikux.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8028	silenceofthespam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8029	siliwangi.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8030	silvercoin.life	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8031	sim-simka.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8032	simaenaga.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8033	simpleitsecurity.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8034	simranaitech.space	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8035	sin.cl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8036	sinaite.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8037	sind-hier.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8038	sind-wir.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8039	sindhier.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8040	sindwir.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8041	sinema.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8042	sinfiltro.cl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8043	singlespride.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8044	sinnlos-mail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8045	sino.tw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8046	sinorto.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8047	siteposter.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8048	six25.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8049	sizzlemctwizzle.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8050	sjuaq.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8051	skeefmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8052	skrak.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8053	skrx.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8054	sky-inbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8055	sky-ts.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8056	skygazerhub.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8057	skyrt.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8058	slapsfromlastnight.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8059	slaskpost.se	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8060	slave-auctions.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8061	slippery.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8062	slipry.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8063	slopsbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8064	slothmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8065	slushmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8066	sluteen.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8067	sly.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8068	smallker.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8069	smapfree24.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8070	smapfree24.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8071	smapfree24.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8072	smapfree24.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8073	smapfree24.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8074	smartemailbox.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8075	smartnator.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8076	smarttalent.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8077	smarttickethub.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8078	smashmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8079	smellfear.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8080	smellrear.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8081	smellypotato.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8082	smeux.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8083	smncloud.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8084	smtp99.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8085	smwg.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8086	smykwb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8087	snakebutt.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8088	snakemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8089	snapmail.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8090	snapmail.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8091	snapwet.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8092	sneakmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8093	snece.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8094	social-mailer.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8095	socialfurry.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8096	sociallymediocre.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8097	socoori.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8098	sofia.re	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8099	sofimail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8100	sofort-mail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8101	sofortmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8102	sofrge.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8103	softkey-office.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8104	softpls.asia	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8105	sogetthis.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8106	sohai.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8107	sohus.cn	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8108	soioa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8109	soisz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8110	solar-impact.pro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8111	solarnyx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8112	solerbe.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8113	solvemail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8114	solventtrap.wiki	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8115	somelora.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8116	songsign.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8117	sonjj.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8118	sonshi.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8119	soodmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8120	soodomail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8121	soodonims.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8122	soombo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8123	soon.it	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8124	soyboy.observer	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8125	spacebazzar.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8126	spam-be-gone.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8127	spam.care	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8128	spam.ceo	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8129	spam.la	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8130	spam.org.es	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8131	spam.su	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8132	spam4.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8133	spamail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8134	spamarrest.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8135	spamavert.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8136	spambob.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8137	spambob.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8138	spambob.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8139	spambog.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8140	spambog.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8141	spambog.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8142	spambog.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8143	spambooger.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8144	spambox.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8145	spambox.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8146	spambox.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8147	spambox.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8148	spamcero.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8149	spamcon.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8150	spamcorptastic.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8151	spamcowboy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8152	spamcowboy.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8153	spamcowboy.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8154	spamday.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8155	spamdecoy.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8156	spamex.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8157	spamfellas.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8158	spamfighter.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8159	spamfighter.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8160	spamfighter.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8161	spamfighter.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8162	spamfighter.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8163	spamfree.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8164	spamfree24.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8165	spamfree24.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8166	spamfree24.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8167	spamfree24.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8168	spamfree24.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8169	spamfree24.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8170	spamgoes.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8171	spamherelots.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8172	spamhereplease.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8173	spamhole.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8174	spamify.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8175	spaminator.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8176	spamkill.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8177	spaml.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8178	spaml.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8179	spamlot.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8180	spammer.fail	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8181	spammotel.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8182	spammy.host	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8183	spamobox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8184	spamoff.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8185	spamsalad.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8186	spamsandwich.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8187	spamslicer.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8188	spamsphere.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8189	spamspot.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8190	spamstack.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8191	spamthis.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8192	spamthis.network	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8193	spamthisplease.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8194	spamtrail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8195	spamtrap.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8196	spamtroll.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8197	spamwc.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8198	spamwc.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8199	spamwc.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8200	spamwc.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8201	speedgaus.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8202	sperma.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8203	spicysoda.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8204	spikio.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8205	spindl-e.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8206	spinly.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8207	spoofmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8208	sportrid.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8209	spr.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8210	spritzzone.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8211	spruzme.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8212	spybox.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8213	spymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8214	spymail.one	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8215	squizzy.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8216	squizzy.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8217	sroff.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8218	sry.li	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8219	ssoia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8220	sssig.one	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8221	stacys.mom	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8222	stanfordujjain.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8223	starlight-breaker.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8224	starmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8225	starpower.space	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8226	startfu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8227	startkeys.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8228	statdvr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8229	stathost.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8230	statiix.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8231	stayhome.li	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8232	steam-area.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8233	steambot.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8234	stexsy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8235	stinkefinger.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8236	stop-my-spam.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8237	stop-my-spam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8238	stop-my-spam.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8239	stop-my-spam.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8240	stop-my-spam.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8241	stop-my-spam.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8242	stopspam.app	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8243	storegmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8244	storiqax.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8245	storj99.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8246	storj99.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8247	streetwisemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8248	stromox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8249	stuckmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8250	stuffmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8251	stufmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8252	stumpfwerk.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8253	stylist-volos.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8254	submic.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8255	suburbanthug.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8256	suckmyd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8257	sudern.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8258	sueshaw.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8259	suexamplesb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8260	suioe.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8261	super-auswahl.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8262	superblohey.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8263	supergreatmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8264	supermailer.jp	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8265	superplatyna.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8266	superrito.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8267	supersave.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8268	superstachel.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8269	superyp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8270	suremail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8271	sute.jp	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8272	svetims.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8273	svip520.cn	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8274	svk.jp	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8275	svxr.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8276	sweetpotato.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8277	sweetxxx.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8278	swift-mail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8279	swift10minutemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8280	swsdz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8281	syinxun.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8282	sylvannet.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8283	symphonyresume.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8284	synarca.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8285	syncax.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8286	syosetu.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8287	syujob.accountants	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8288	szerz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8289	tacomail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8290	tafmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8291	tafoi.gr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8292	taglead.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8293	tagmymedia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8294	tagyourself.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8295	taimb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8296	talkinator.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8297	talmetry.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8298	tanlanav.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8299	tanukis.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8300	taobudao.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8301	tapchicuoihoi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8302	taphear.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8303	tapi.re	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8304	tartinemoi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8305	tarzanmail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8306	tastrg.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8307	tatsu.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8308	taugr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8309	taukah.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8310	taxibmt.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8311	tb-on-line.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8312	tbgroupconsultants.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8313	tcwlm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8314	tcwlx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8315	tdtda.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8316	tech69.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8317	techblast.ch	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8318	techemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8319	techgroup.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8320	technoproxy.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8321	techusa.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8322	teerest.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8323	teewars.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8324	tefl.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8325	telecomix.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8326	teleg.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8327	telegmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8328	teleworm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8329	teleworm.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8330	telimail.online	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8331	tellos.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8332	telvetto.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8333	teml.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8334	temp-link.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8335	temp-mail.best	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8336	temp-mail.cfd	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8337	temp-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8338	temp-mail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8339	temp-mail.now	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8340	temp-mail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8341	temp-mail.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8342	temp-mail.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8343	temp-mails.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8344	tempail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8345	tempalias.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8346	tempe-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8347	tempemail.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8348	tempemail.co.za	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8349	tempemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8350	tempemail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8351	tempemailgen.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8352	tempemaill.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8353	tempemailo.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8354	tempinbox.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8355	tempinbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8356	tempmail.cn	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8357	tempmail.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8358	tempmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8359	tempmail.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8360	tempmail.id.vn	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8361	tempmail.io.vn	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8362	tempmail.it	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8363	tempmail.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8364	tempmail.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8365	tempmail.vip	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8366	tempmail.ws	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8367	tempmail2.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8368	tempmaildemo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8369	tempmailer.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8370	tempmailer.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8371	tempmailer.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8372	tempmailfree.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8373	tempmailo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8374	tempmails.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8375	tempmailyo.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8376	tempomail.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8377	tempomail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8378	tempomailo.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8379	temporarily.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8380	temporarioemail.com.br	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8381	temporary-mail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8382	temporaryemail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8383	temporaryemail.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8384	temporaryforwarding.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8385	temporaryinbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8386	temporarymailaddress.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8387	tempp-mails.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8388	temppppo.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8389	tempr.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8390	tempsky.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8391	temptami.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8392	tempthe.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8393	tempymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8394	tensi.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8395	tenull.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8396	ternaklele.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8397	testore.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8398	testudine.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8399	tevstart.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8400	tgduck.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8401	thanksnospam.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8402	thankyou2010.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8403	thatim.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8404	thc.st	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8405	the23app.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8406	theaviors.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8407	thebearshark.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8408	thecarinformation.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8409	thechildrensfocus.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8410	thecity.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8411	thecloudindex.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8412	thediamants.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8413	thedirhq.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8414	theeyeoftruth.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8415	thejoker5.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8416	thelightningmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8417	thelimestones.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8418	thembones.com.au	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8419	themegreview.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8420	themostemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8421	thereddoors.online	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8422	theroyalweb.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8423	thescrappermovie.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8424	thespamfather.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8425	theteastory.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8426	thetechnext.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8427	thex.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8428	thichanthit.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8429	thietbivanphong.asia	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8430	thirifara.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8431	thisisnotmyrealemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8432	thismail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8433	thisurl.website	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8434	thnikka.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8435	thoas.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8436	thraml.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8437	thrma.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8438	throam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8439	thrott.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8440	throwam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8441	throwawayemailaddress.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8442	throwawaymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8443	throwawaymail.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8444	throya.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8445	thrubay.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8446	thshyo.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8447	thunderbolt.science	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8448	thunkinator.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8449	thxmate.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8450	tiapz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8451	tic.ec	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8452	tidissajiiu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8453	tikanony.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8454	tiktakgrab.shop	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8455	tilien.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8456	timgiarevn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8457	timkassouf.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8458	tinoza.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8459	tinytimer.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8460	tinyurl24.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8461	tipsb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8462	tittbit.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8463	tiv.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8464	tizi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8465	tkitc.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8466	tlpn.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8467	tmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8468	tmail.edu.rs	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8469	tmail.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8470	tmail.link	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8471	tmail.ws	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8472	tmail3.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8473	tmail6.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8474	tmail9.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8475	tmaile.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8476	tmailinator.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8477	tmails.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8478	tmmbt.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8479	tmpbox.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8480	tmpemails.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8481	tmpeml.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8482	tmpeml.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8483	tmpjr.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8484	tmpmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8485	tmpmail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8486	tmpmailtor.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8487	tmpnator.live	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8488	tmpx.sa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8489	tnbeta.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8490	toaik.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8491	toddsbighug.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8492	tofeat.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8493	tohru.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8494	toiea.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8495	tokem.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8496	token.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8497	tokenmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8498	tonaeto.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8499	tonne.to	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8500	tonymanso.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8501	too.li	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8502	toolbox.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8503	toolnator.plus	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8504	toomail.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8505	toon.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8506	top-shop-tovar.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8507	top101.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8508	top1mail.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8509	top1post.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8510	topdatamaster.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8511	topinrock.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8512	topmail2.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8513	topmail2.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8514	topofertasdehoy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8515	topranklist.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8516	toprumours.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8517	topvu.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8518	tormail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8519	tospage.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8520	toss.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8521	tosunkaya.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8522	totallynotfake.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8523	totalvista.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8524	totesmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8525	totoan.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8526	tourcc.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8527	tp-qa-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8528	tpwlb.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8529	tqoai.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8530	tqosi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8531	trackden.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8532	tradermail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8533	tranceversal.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8534	translateid.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8535	trap-mail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8536	trash-amil.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8537	trash-mail.at	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8538	trash-mail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8539	trash-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8540	trash-mail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8541	trash-mail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8542	trash-mail.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8543	trash-mail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8544	trash-mail.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8545	trash-me.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8546	trash2009.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8547	trash2010.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8548	trash2011.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8549	trashcanmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8550	trashdevil.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8551	trashdevil.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8552	trashemail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8553	trashemails.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8554	trashinbox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8555	trashmail.at	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8556	trashmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8557	trashmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8558	trashmail.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8559	trashmail.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8560	trashmail.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8561	trashmail.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8562	trashmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8563	trashmail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8564	trashmail.se	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8565	trashmail.ws	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8566	trashmailer.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8567	trashmailgenerator.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8568	trashmails.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8569	trashymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8570	trashymail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8571	trasz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8572	trayna.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8573	trbvm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8574	trbvn.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8575	trbvo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8576	trend-maker.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8577	trfu.to	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8578	trgfu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8579	trgovinanaveliko.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8580	trialmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8581	trickmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8582	trillianpro.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8583	triots.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8584	trixtrux1.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8585	trolebrotmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8586	trollproject.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8587	tropicalbass.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8588	tropovenamail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8589	trungtamtoeic.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8590	truthfinderlogin.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8591	tryalert.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8592	tryninja.io	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8593	tryzoe.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8594	tsderp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8595	ttirv.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8596	ttszuo.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8597	tualias.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8598	tumroc.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8599	tuofs.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8600	tupmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8601	turoid.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8602	turual.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8603	turuma.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8604	tutuapp.bid	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8605	tvchd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8606	tverya.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8607	twinmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8608	twkly.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8609	twocowmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8610	twoweirdtricks.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8611	twzhhq.online	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8612	txcct.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8613	txen.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8614	txtadvertise.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8615	tyhe.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8616	tyldd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8617	tympe.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8618	uacro.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8619	uber-mail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8620	ubinert.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8621	ubismail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8622	ubm.md	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8623	ucche.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8624	ucupdong.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8625	uemail99.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8626	ufacturing.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8627	ufokeuabmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8628	ug.wtf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8629	uggsrock.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8630	uguuchantele.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8631	uhe2.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8632	uhhu.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8633	uiemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8634	uiu.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8635	ujijima1129.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8636	uk.to	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8637	ukm.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8638	ultra.fyi	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8639	ultrada.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8640	uma3.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8641	umail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8642	umil.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8643	undeadbank.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8644	underseagolf.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8645	undo.it	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8646	unicodeworld.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8647	unids.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8648	unimark.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8649	unit7lahaina.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8650	universall.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8651	unmail.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8652	unratito.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8653	uooos.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8654	uorak.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8655	upliftnow.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8656	uplipht.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8657	uploadnolimit.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8658	upozowac.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8659	upsnab.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8660	urfunktion.se	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8661	urhen.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8662	uroid.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8663	us.af	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8664	us.to	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8665	usa.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8666	usa.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8667	usako.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8668	usbc.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8669	usdtbeta.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8670	used-product.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8671	ushijima1129.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8672	ushijima1129.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8673	ushijima1129.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8674	ushijima1129.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8675	ushijima1129.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8676	usm.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8677	utiket.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8678	uu.gl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8679	uu2.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8680	uue.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8681	uuf.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8682	uuii.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8683	uwork4.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8684	uyhip.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8685	uz8.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8686	vaasfc4.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8687	vaati.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8688	vafyxh.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8689	valemail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8690	valhalladev.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8691	vankin.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8692	vasteron.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8693	vcois.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8694	vctel.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8695	vda.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8696	vddaz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8697	vdig.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8698	veanlo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8699	veb37.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8700	veltexline.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8701	vemomail.win	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8702	venompen.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8703	veo.kr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8704	ver0.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8705	ver0.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8706	ver0.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8707	ver0.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8708	ver0.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8709	vercelli.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8710	vercelli.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8711	vercelli.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8712	vercelli.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8713	verdejo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8714	vermutlich.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8715	veruvercomail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8716	veryday.ch	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8717	veryday.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8718	veryday.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8719	veryrealemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8720	ves.ink	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8721	vesa.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8722	vetra.cyou	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8723	vevs.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8724	vexi.my	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8725	via.tokyo.jp	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8726	vibzi.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8727	vickaentb.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8728	victime.ninja	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8729	victoriaalison.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8730	victoriantwins.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8731	vidchart.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8732	viditag.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8733	vidwobox.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8734	viewcastmedia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8735	viewcastmedia.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8736	viewcastmedia.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8737	vigilantkeep.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8738	vikingsonly.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8739	vinernet.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8740	vintomaper.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8741	vipepe.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8742	vipmail.name	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8743	vipmail.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8744	vips.pics	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8745	vipxm.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8746	viralplays.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8747	virtualemail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8748	visal007.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8749	visal168.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8750	visal168.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8751	visal168.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8752	visal168.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8753	visal168.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8754	visignal.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8755	viv2.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8756	vixletdev.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8757	vixtricks.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8758	vjoid.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8759	vjoid.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8760	vjuum.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8761	vkbb.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8762	vkbb.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8763	vkbt.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8764	vkbt.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8765	vkcbt.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8766	vkcbt.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8767	vkcode.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8768	vkfu.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8769	vkfu.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8770	vkpr.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8771	vkr1.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8772	vkrr.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8773	vkrr.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8774	vlemi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8775	vmailing.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8776	vmani.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8777	vmpanda.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8778	vn-one.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8779	vncctv.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8780	vnedu.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8781	voidbay.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8782	volaj.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8783	volku.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8784	voltaer.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8785	vomoto.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8786	vorga.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8787	votiputox.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8788	voxelcore.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8789	voxinh.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8790	vpn.st	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8791	vps30.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8792	vps911.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8793	vradportal.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8794	vremonte24-store.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8795	vrmtr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8796	vsimcard.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8797	vsmailpro.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8798	vssms.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8799	vtxmail.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8800	vubby.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8801	vuiy.pw	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8802	vuket.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8803	vulca.sbs	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8804	vusra.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8805	vvatxiy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8806	vwhins.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8807	vxsolar.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8808	vztc.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8809	w-asertun.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8810	w3internet.co.uk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8811	waivey.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8812	wakingupesther.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8813	walala.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8814	walkmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8815	walkmail.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8816	wallm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8817	wanko.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8818	watch-harry-potter.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8819	watchever.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8820	watchfull.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8821	watchironman3onlinefreefullmovie.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8822	waterisgone.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8823	watrf.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8824	wazabi.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8825	wbdev.tech	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8826	wbml.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8827	web-contact.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8828	web-ideal.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8829	web-inc.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8830	web-mail.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8831	web2mailco.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8832	webcontact-france.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8833	webemail.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8834	webhook.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8835	webm4il.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8836	webmail24.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8837	webofip.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8838	webscash.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8839	webtrip.ch	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8840	webuser.in	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8841	wecp.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8842	wecp.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8843	wee.my	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8844	weekfly.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8845	wef.gr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8846	weg-werf-email.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8847	wegwerf-email-addressen.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8848	wegwerf-email-adressen.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8849	wegwerf-email.at	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8850	wegwerf-email.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8851	wegwerf-email.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8852	wegwerf-emails.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8853	wegwerfadresse.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8854	wegwerfemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8855	wegwerfemail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8856	wegwerfemail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8857	wegwerfemail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8858	wegwerfemail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8859	wegwerfemailadresse.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8860	wegwerfmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8861	wegwerfmail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8862	wegwerfmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8863	wegwerfmail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8864	wegwerpmailadres.nl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8865	wegwrfmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8866	wegwrfmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8867	wegwrfmail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8868	weizixu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8869	wekawa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8870	welikecookies.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8871	wellsfargocomcardholders.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8872	wemel.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8873	wenkuu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8874	wentcity.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8875	wep.email	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8876	wetrainbayarea.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8877	wetrainbayarea.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8878	wfgdfhj.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8879	wg0.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8880	wh4f.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8881	whaaaaaaaaaat.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8882	whatagarbage.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8883	whatiaas.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8884	whatifanalytics.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8885	whatpaas.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8886	whatsaas.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8887	whiffles.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8888	whopy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8889	whyspam.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8890	wibblesmith.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8891	wickmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8892	widaryanto.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8893	widget.gg	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8894	wiemei.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8895	wierie.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8896	wifimaple.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8897	wifioak.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8898	wikfee.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8899	wikidocuslava.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8900	wilemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8901	willhackforfood.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8902	willselfdestruct.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8903	wimsg.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8904	winemaven.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8905	winocs.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8906	wins.com.br	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8907	wir-sind.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8908	wishy.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8909	wlist.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8910	wlsom.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8911	wmail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8912	wmail.club	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8913	wnbaldwy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8914	wokcy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8915	wolfmail.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8916	wolfsmail.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8917	wollan.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8918	womp-wo.mp	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8919	woopros.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8920	worldlylife.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8921	worldspace.link	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8922	wpdork.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8923	wpg.im	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8924	wralawfirm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8925	writeme.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8926	wronghead.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8927	ws.gy	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8928	wsym.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8929	wudet.men	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8930	wuespdj.xyz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8931	wupics.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8932	wuuvo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8933	wuzak.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8934	wuzup.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8935	wuzupmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8936	wwc8.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8937	wwjmp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8938	wwvk.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8939	wwvk.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8940	wwwnew.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8941	wxnw.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8942	wyoxafp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8943	wywnxa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8944	wzofit.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8945	x-lab.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8946	x24.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8947	xagloo.co	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8948	xagloo.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8949	xbaby69.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8950	xcode.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8951	xcodes.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8952	xcompress.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8953	xcoxc.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8954	xcpy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8955	xemaps.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8956	xemne.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8957	xenta.cfd	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8958	xents.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8959	xepa.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8960	xfavaj.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8961	xidealx.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8962	ximenor.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8963	xjoi.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8964	xkx.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8965	xkxkud.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8966	xl.cx	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8967	xmailer.be	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8968	xmailtm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8969	xmaily.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8970	xn--9kq967o.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8971	xn--d-bga.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8972	xn--yaho-sqa.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8973	xojxe.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8974	xost.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8975	xoxox.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8976	xperiae5.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8977	xrap.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8978	xstyled.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8979	xvx.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8980	xww.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8981	xxhamsterxx.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8982	xxi2.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8983	xxl.st	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8984	xxlocanto.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8985	xxolocanto.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8986	xxqx3802.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8987	xxvk.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8988	xxvk.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8989	xxxhi.cc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8990	xy9ce.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8991	xylar.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8992	xylar.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8993	xyzfree.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8994	xzsok.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8995	yabai-oppai.tk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8996	yabes.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8997	yahmail.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8998	yahooproduct.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
8999	yamail.win	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9000	yanet.me	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9001	yannmail.win	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9002	yapped.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9003	yaqp.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9004	yarnpedia.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9005	ycare.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9006	ycn.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9007	ye.vc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9008	yecp.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9009	yecp.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9010	yedi.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9011	yeezus.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9012	yep.it	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9013	yermail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9014	yhg.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9015	ynmrealty.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9016	yodx.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9017	yogamaven.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9018	yoggm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9019	yomail.edu.pl	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9020	yomail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9021	yoo.ro	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9022	yopmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9023	yopmail.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9024	yopmail.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9025	yopmail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9026	yopmail.pp.ua	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9027	yordanmail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9028	you-spam.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9029	yougotgoated.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9030	youmail.ga	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9031	youmailr.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9032	youneedmore.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9033	youpymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9034	your5.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9035	your5.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9036	yourdomain.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9037	youremail.cf	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9038	yourewronghereswhy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9039	yourlms.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9040	yourspamgoesto.space	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9041	yourtube.ml	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9042	youxiang.dev	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9043	yroid.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9044	yspend.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9045	ytnhy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9046	ytpayy.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9047	yugasandrika.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9048	yui.it	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9049	yun.pics	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9050	yuoia.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9051	yuurok.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9052	ywzmb.top	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9053	yxdad.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9054	yxdad.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9055	yxzx.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9056	yyolf.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9057	yzm.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9058	z-o-e-v-a.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9059	z0d.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9060	z1p.biz	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9061	z86.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9062	zain.site	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9063	zainmax.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9064	zaktouni.fr	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9065	zarabotokdoma11.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9066	zarkbin.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9067	zasod.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9068	zaym-zaym.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9069	zcovz.ru	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9070	zcovz.store	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9071	zcrcd.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9072	zdenka.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9073	ze.tc	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9074	zebins.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9075	zebins.eu	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9076	zehnminuten.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9077	zehnminutenmail.de	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9078	zemzar.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9079	zepp.dk	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9080	zeronerbacomail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9081	zetmail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9082	zfymail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9083	zhaoqian.ninja	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9084	zhaoyuanedu.cn	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9085	zhcne.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9086	zhewei88.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9087	zhorachu.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9088	zik.dj	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9089	zipcad.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9090	zipcatfish.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9091	zipo1.gq	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9092	zippymail.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9093	zipsendtest.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9094	zira.my	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9095	ziragold.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9096	zivox.sbs	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9097	zizo7.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9098	zmail.cam	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9099	zoaxe.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9100	zoemail.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9101	zoemail.net	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9102	zoemail.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9103	zoetropes.org	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9104	zombie-hive.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9105	zomg.info	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9106	zsero.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9107	zudpck.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9108	zumpul.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9109	zv68.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9110	zvvzuv.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9111	zx81.ovh	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9112	zxcv.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9113	zxcvbnm.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9114	zymuying.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9115	zyns.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9116	zzi.us	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9117	zzrgg.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
9118	zzz.com	2025-08-18 22:02:11.236893+00	2025-08-18 22:02:11.236893+00
\.


--
-- Data for Name: federated_credentials; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.federated_credentials (id, issuer, user_id) FROM stdin;
\.


--
-- Data for Name: user_roles; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.user_roles (id, name, created_at, updated_at) FROM stdin;
1	student	2024-08-28 00:28:43.726843+00	2024-08-28 00:28:43.726843+00
2	volunteer	2024-08-28 00:28:43.727419+00	2024-08-28 00:28:43.727419+00
3	admin	2024-08-28 00:28:43.727767+00	2024-08-28 00:28:43.727767+00
4	teacher	2024-08-28 00:28:44.179217+00	2024-08-28 00:28:44.179217+00
5	ambassador	2025-06-02 18:00:23.062561+00	2025-06-02 18:00:23.062561+00
\.


--
-- Data for Name: feedbacks; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.feedbacks (id, topic_id, subject_id, user_role_id, session_id, student_tutoring_feedback, student_counseling_feedback, volunteer_feedback, comment, user_id, legacy_feedbacks, created_at, updated_at, mongo_id) FROM stdin;
\.


--
-- Data for Name: grade_levels; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.grade_levels (id, name, created_at, updated_at) FROM stdin;
1	8th	2024-08-28 00:28:43.73212+00	2024-08-28 00:28:43.73212+00
2	9th	2024-08-28 00:28:43.732526+00	2024-08-28 00:28:43.732526+00
3	10th	2024-08-28 00:28:43.732855+00	2024-08-28 00:28:43.732855+00
4	11th	2024-08-28 00:28:43.733156+00	2024-08-28 00:28:43.733156+00
5	12th	2024-08-28 00:28:43.733458+00	2024-08-28 00:28:43.733458+00
6	College	2024-08-28 00:28:43.733755+00	2024-08-28 00:28:43.733755+00
7	Other	2024-08-28 00:28:44.156618+00	2024-08-28 00:28:44.156618+00
8	6th	2024-08-28 00:28:44.173325+00	2024-08-28 00:28:44.173325+00
9	7th	2024-08-28 00:28:44.173325+00	2024-08-28 00:28:44.173325+00
\.


--
-- Data for Name: ip_addresses; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.ip_addresses (id, ip, status, created_at, updated_at, mongo_id) FROM stdin;
2	::ffff:10.0.2.2	\N	2026-05-18 21:28:37.66987+00	2026-05-18 21:28:37.66987+00	\N
\.


--
-- Data for Name: postal_codes; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.postal_codes (code, us_state_code, income, location, created_at, updated_at, cbsa_income, state_income) FROM stdin;
00501	NY	1000000	(40.81,-73.04)	2024-08-28 00:28:43.710304+00	2024-08-28 00:28:43.710304+00	\N	\N
00544	NY	1000000	(40.81,-73.04)	2024-08-28 00:28:43.722499+00	2024-08-28 00:28:43.722499+00	\N	\N
00000	NA	0	(0,0)	2024-08-28 00:28:43.723697+00	2024-08-28 00:28:43.723697+00	\N	\N
9001	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9002	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9003	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9004	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9005	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9006	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9008	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9009	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9010	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9011	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9012	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9013	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9014	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9015	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9016	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9017	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9018	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9020	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9021	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9034	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9044	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9046	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9049	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9053	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9055	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9060	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9067	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9068	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9069	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9079	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9094	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9095	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9096	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9103	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9104	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9107	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9112	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9113	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9114	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9115	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9116	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9123	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9125	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9126	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9128	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9131	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9135	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9136	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9138	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9139	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9140	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9142	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9154	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9160	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9170	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9171	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9172	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9173	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9174	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9175	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9176	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9177	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9178	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9180	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9186	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9203	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9204	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9211	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9213	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9214	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9216	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9226	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9227	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9240	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9241	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9242	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9250	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9261	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9263	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9264	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9265	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9266	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9276	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9277	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9278	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9279	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9283	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9285	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9287	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9289	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9290	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9291	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9292	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9301	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9302	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9304	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9305	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9306	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9307	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9309	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9310	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9311	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9312	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9313	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9315	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9316	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9317	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9318	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9319	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9320	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9321	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9322	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9323	AE	1000000	(-44.25,33.53)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9330	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9333	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9337	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9340	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9343	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9347	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9348	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9351	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9352	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9354	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9355	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9356	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9357	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9363	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9365	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9366	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9378	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9381	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9401	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9403	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9410	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9421	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9447	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9454	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9456	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9459	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9461	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9463	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9464	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9467	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9468	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9469	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9470	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9487	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9488	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9489	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9490	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9491	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9494	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9496	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9497	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9498	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9501	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9502	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9503	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9504	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9505	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9506	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9507	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9508	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9509	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9510	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9511	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9512	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9513	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9514	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9517	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9520	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9522	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9523	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9524	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9532	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9533	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9534	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9541	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9542	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9543	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9544	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9545	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9550	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9554	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9556	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9564	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9565	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9566	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9567	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9568	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9569	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9570	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9573	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9574	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9575	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9576	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9577	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9578	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9579	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9581	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9582	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9583	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9586	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9587	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9588	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9589	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9590	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9591	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9592	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9593	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9594	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9595	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9596	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9599	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9600	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9601	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9602	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9603	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9604	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9605	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9606	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9607	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9608	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9609	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9610	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9613	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9614	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9617	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9618	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9620	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9621	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9622	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9623	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9624	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9625	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9626	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9627	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9630	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9631	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9633	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9634	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9636	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9642	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9643	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9645	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9647	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9648	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9649	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9701	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9702	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9703	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9704	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9705	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9706	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9707	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9708	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9709	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9710	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9711	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9712	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9714	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9715	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9716	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9717	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9718	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9719	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9720	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9722	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9723	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9724	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9725	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9726	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9727	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9728	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9729	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9730	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9731	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9732	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9733	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9734	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9735	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9736	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9737	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9738	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9739	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9741	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9742	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9743	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9744	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9745	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9748	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9749	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9750	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9751	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9752	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9753	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9754	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9755	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9756	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9758	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9759	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9760	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9761	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9762	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9769	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9777	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9780	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9789	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9800	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9801	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9802	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9803	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9804	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9805	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9806	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9807	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9808	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9809	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9810	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9811	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9812	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9813	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9814	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9815	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9816	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9817	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9818	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9820	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9821	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9822	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9823	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9824	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9825	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9826	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9827	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9828	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9829	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9830	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9831	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9832	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9833	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9834	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9836	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9837	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9838	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9839	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9841	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9842	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9844	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9845	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9846	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9847	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9848	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9851	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9852	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9853	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9854	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9855	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9856	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9857	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9858	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9859	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9860	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9861	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9862	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9863	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9864	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9865	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9867	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9868	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9869	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9870	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9873	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9874	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9875	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9876	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9877	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9880	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9890	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9892	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9895	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9898	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9901	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9902	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9903	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9904	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9908	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9909	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9910	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9974	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9975	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9976	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
9977	AE	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34001	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34002	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34004	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34007	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34008	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34011	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34020	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34021	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34022	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34023	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34024	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34025	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34030	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34031	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34032	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34033	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34034	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34035	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34036	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34037	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34038	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34039	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34041	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34042	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34044	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34050	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34051	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34052	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34053	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34054	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34055	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34058	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34060	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34066	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34067	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34068	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34069	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34078	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34080	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34081	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34082	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34083	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34084	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34085	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34086	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34087	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34088	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34089	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34090	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34091	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34092	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34093	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34094	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
34095	AA	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96201	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96202	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96203	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96204	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96205	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96206	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96207	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96208	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96209	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96210	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96212	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96213	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96214	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96218	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96224	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96251	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96257	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96258	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96260	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96262	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96264	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96266	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96267	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96269	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96271	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96273	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96275	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96276	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96278	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96283	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96284	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96297	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96301	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96303	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96306	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96309	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96310	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96311	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96315	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96319	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96321	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96322	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96323	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96326	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96328	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96330	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96331	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96336	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96337	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96338	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96339	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96343	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96346	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96347	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96349	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96350	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96351	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96362	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96365	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96367	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96368	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96370	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96371	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96372	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96373	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96374	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96375	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96376	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96377	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96378	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96379	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96380	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96382	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96384	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96385	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96386	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96387	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96388	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96389	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96401	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96502	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96504	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96505	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96507	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96510	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96511	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96515	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96516	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96517	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96520	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96521	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96522	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96530	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96531	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96532	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96534	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96535	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96537	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96539	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96540	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96542	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96543	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96546	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96548	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96549	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96550	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96551	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96552	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96553	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96554	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96555	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96557	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96562	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96577	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96578	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96595	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96598	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96599	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96601	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96602	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96603	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96604	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96605	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96606	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96607	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96608	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96609	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96610	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96611	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96612	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96613	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96615	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96616	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96617	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96619	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96620	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96628	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96629	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96632	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96633	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96641	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96642	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96643	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96644	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96645	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96649	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96650	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96657	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96660	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96661	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96662	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96663	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96664	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96665	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96666	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96667	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96668	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96669	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96670	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96671	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96672	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96673	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96674	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96675	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96677	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96678	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96679	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96681	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96682	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96683	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96686	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96691	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96692	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96693	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96694	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96695	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96696	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96698	AP	1000000	(0,0)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
601	PR	16001	(18.16,-66.72)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
602	PR	19801	(18.38,-67.18)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
603	PR	18973	(18.43,-67.15)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
604	PR	0	(18.43,-67.15)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
605	PR	0	(18.43,-67.15)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
606	PR	15298	(18.18,-66.98)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
610	PR	23612	(18.28,-67.14)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
611	PR	0	(18.28,-66.79)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
612	PR	24339	(18.45,-66.73)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
613	PR	0	(18.45,-66.73)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
614	PR	0	(18.45,-66.73)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
616	PR	20805	(18.42,-66.67)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
617	PR	19838	(18.45,-66.56)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
622	PR	17290	(17.99,-67.15)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
623	PR	20448	(18.08,-67.14)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
624	PR	19342	(18.06,-66.72)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
627	PR	20616	(18.48,-66.84)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
631	PR	12188	(18.19,-66.82)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
636	PR	0	(18.15,-67.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
637	PR	22106	(18.08,-66.96)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
638	PR	18914	(18.33,-66.47)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
641	PR	19972	(18.27,-66.7)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
646	PR	37357	(18.47,-66.27)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
647	PR	17659	(17.96,-66.94)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
650	PR	22310	(18.36,-66.56)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
652	PR	24154	(18.45,-66.6)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
653	PR	15234	(17.99,-66.89)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
656	PR	19699	(18.02,-66.79)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
659	PR	23679	(18.48,-66.82)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
660	PR	23658	(18.14,-67.12)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
662	PR	18840	(18.5,-67.02)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
664	PR	17403	(18.22,-66.59)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
667	PR	16166	(18.04,-67.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
669	PR	19540	(18.29,-66.88)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
670	PR	17861	(18.27,-67.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
674	PR	23424	(18.43,-66.48)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
676	PR	18630	(18.39,-67.11)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
677	PR	29440	(18.34,-67.25)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
678	PR	20992	(18.47,-66.93)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
680	PR	20674	(18.2,-67.14)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
681	PR	0	(18.2,-67.14)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
682	PR	20240	(18.22,-67.16)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
683	PR	21870	(18.08,-67.04)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
685	PR	18690	(18.33,-66.99)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
687	PR	22147	(18.32,-66.4)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
688	PR	20520	(18.38,-66.62)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
690	PR	22042	(18.49,-67.09)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
692	PR	23253	(18.41,-66.32)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
693	PR	24677	(18.44,-66.39)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
694	PR	0	(18.48,-66.39)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
698	PR	20794	(18.03,-66.86)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
703	PR	21940	(18.25,-66.1)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
704	PR	20742	(17.96,-66.22)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
705	PR	23627	(18.14,-66.26)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
707	PR	23232	(18,-65.9)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
714	PR	19524	(17.97,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
715	PR	13750	(18.01,-66.56)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
716	PR	21350	(17.98,-66.6)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
717	PR	16926	(18,-66.61)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
718	PR	21011	(18.21,-65.73)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
719	PR	23625	(18.3,-66.24)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
720	PR	16709	(18.22,-66.39)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
721	PR	0	(18.37,-65.77)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
723	PR	19915	(18,-66.01)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
725	PR	26273	(18.23,-66.03)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
726	PR	0	(18.23,-66.03)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
727	PR	37017	(18.22,-66.07)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
728	PR	22100	(17.99,-66.66)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
729	PR	26701	(18.37,-65.9)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
730	PR	19328	(18.03,-66.62)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
731	PR	19853	(18.11,-66.63)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
732	PR	0	(17.98,-66.6)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
733	PR	0	(17.98,-66.6)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
734	PR	0	(17.98,-66.6)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
735	PR	22403	(18.25,-65.68)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
736	PR	25507	(18.11,-66.16)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
737	PR	0	(18.11,-66.16)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
738	PR	24045	(18.33,-65.65)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
739	PR	22474	(18.17,-66.15)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
740	PR	15061	(18.33,-65.63)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
741	PR	25750	(18.16,-65.75)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
742	PR	0	(18.27,-65.65)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
744	PR	0	(18.22,-65.79)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
745	PR	27260	(18.38,-65.83)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
751	PR	21315	(17.97,-66.29)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
754	PR	23476	(18.19,-65.96)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
757	PR	23965	(17.97,-66.4)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
765	PR	22301	(18.13,-65.44)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
766	PR	23195	(18.13,-66.48)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
767	PR	20785	(18.04,-65.87)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
769	PR	24221	(18.08,-66.36)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
771	PR	25175	(18.18,-65.86)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
772	PR	20101	(18.43,-65.88)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
773	PR	25135	(18.37,-65.71)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
775	PR	33625	(18.33,-65.3)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
777	PR	21426	(18.22,-65.91)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
778	PR	39044	(18.25,-65.97)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
780	PR	23592	(18.09,-66.57)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
782	PR	16700	(18.22,-66.22)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
783	PR	17808	(18.34,-66.31)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
784	PR	21116	(17.97,-66.11)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
785	PR	0	(17.97,-66.11)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
786	PR	37552	(18.16,-66.23)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
791	PR	25582	(18.15,-65.81)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
792	PR	0	(18.15,-65.81)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
794	PR	19682	(18.18,-66.3)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
795	PR	23528	(18.05,-66.5)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
801	VI	0	(18.35,-64.93)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
802	VI	0	(18.35,-64.93)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
803	VI	0	(18.35,-64.93)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
804	VI	0	(18.35,-64.93)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
805	VI	0	(18.34,-64.93)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
820	VI	0	(17.74,-64.7)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
821	VI	0	(17.74,-64.7)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
822	VI	0	(17.74,-64.7)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
823	VI	0	(17.74,-64.7)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
824	VI	0	(17.74,-64.7)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
830	VI	0	(18.33,-64.79)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
831	VI	0	(18.33,-64.79)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
840	VI	0	(17.71,-64.88)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
841	VI	0	(17.71,-64.88)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
850	VI	0	(17.76,-64.82)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
851	VI	0	(17.73,-64.8)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
901	PR	40839	(18.47,-66.1)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
902	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
906	PR	0	(18.46,-66.09)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
907	PR	54813	(18.45,-66.08)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
908	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
909	PR	24201	(18.44,-66.07)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
910	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
911	PR	52912	(18.45,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
912	PR	28107	(18.45,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
913	PR	4506	(18.45,-66.04)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
914	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
915	PR	15508	(18.44,-66.05)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
916	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
917	PR	21911	(18.42,-66.05)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
918	PR	43022	(18.42,-66.07)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
919	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
920	PR	33612	(18.41,-66.09)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
921	PR	23803	(18.39,-66.09)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
922	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
923	PR	18466	(18.41,-66.04)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
924	PR	20848	(18.4,-66.01)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
925	PR	17024	(18.4,-66.05)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
926	PR	45197	(18.35,-66.05)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
927	PR	51667	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
928	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
929	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
930	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
931	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
933	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
934	PR	0	(18.41,-66.12)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
935	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
936	PR	0	(18.4,-66.07)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
937	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
939	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
940	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
949	PR	32175	(18.44,-66.25)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
950	PR	0	(18.46,-66.23)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
951	PR	0	(18.43,-66.25)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
952	PR	18679	(18.42,-66.19)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
953	PR	34545	(18.39,-66.25)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
954	PR	0	(18.39,-66.25)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
955	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
956	PR	27862	(18.32,-66.17)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
957	PR	30522	(18.37,-66.19)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
958	PR	0	(18.28,-66.13)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
959	PR	36643	(18.39,-66.15)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
960	PR	0	(18.42,-66.15)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
961	PR	36292	(18.41,-66.17)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
962	PR	18520	(18.44,-66.15)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
963	PR	0	(18.43,-66.11)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
965	PR	19460	(18.43,-66.11)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
966	PR	65114	(18.4,-66.12)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
968	PR	88869	(18.41,-66.1)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
969	PR	58539	(18.38,-66.11)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
970	PR	0	(18.38,-66.11)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
971	PR	29418	(18.32,-66.12)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
975	PR	0	(18.4,-66.06)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
976	PR	39346	(18.36,-66.01)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
977	PR	0	(18.36,-66.01)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
978	PR	0	(18.37,-66.01)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
979	PR	47639	(18.44,-66.03)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
981	PR	0	(18.4,-65.98)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
982	PR	28143	(18.41,-65.99)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
983	PR	30010	(18.4,-65.98)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
984	PR	0	(18.4,-65.98)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
985	PR	31349	(18.41,-65.95)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
986	PR	0	(18.4,-65.98)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
987	PR	37438	(18.34,-65.94)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
988	PR	0	(18.4,-65.98)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96799	AS	0	(-14.27,-170.7)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96910	GU	0	(13.47,144.74)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96912	GU	0	(13.51,144.83)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96913	GU	0	(13.46,144.79)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96915	GU	0	(13.38,144.66)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96916	GU	0	(13.26,144.66)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96917	GU	0	(13.27,144.74)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96919	GU	0	(13.46,144.74)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96921	GU	0	(13.46,144.79)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96923	GU	0	(13.43,144.79)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96928	GU	0	(13.38,144.65)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96929	GU	0	(13.53,144.88)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96931	GU	0	(13.48,144.77)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96932	GU	0	(13.47,144.74)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96939	PW	0	(7.51,134.58)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96940	PW	0	(7.5,134.5)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96941	FM	0	(6.85,158.26)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96942	FM	0	(7.33,151.8)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96943	FM	0	(9.5,138.14)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96944	FM	0	(5.29,162.97)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96950	MP	0	(15.17,145.75)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96951	MP	0	(14.15,145.21)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96952	MP	0	(15,145.63)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96960	MH	0	(7.11,171.18)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
96970	MH	0	(8.78,167.73)	2024-08-28 00:28:44.091916+00	2024-08-28 00:28:44.091916+00	\N	\N
\.


--
-- Data for Name: ineligible_students; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.ineligible_students (id, email, postal_code, ip_address_id, school_id, grade_level_id, created_at, updated_at, mongo_id, referred_by) FROM stdin;
\.


--
-- Data for Name: legacy_availability_histories; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.legacy_availability_histories (id, mongo_id, user_id, timezone, recorded_at, legacy_availability, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: moderation_actions; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.moderation_actions (id, action_name, description) FROM stdin;
\.


--
-- Data for Name: moderation_categories; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.moderation_categories (id, name) FROM stdin;
1	PII
2	HATE_SPEECH
3	PLATFORM_CIRCUMVENTION
4	INAPPROPRIATE_CONTENT
5	SAFETY
6	Explicit
7	Non-Explicit Nudity of Intimate parts and Kissing
8	Swimwear or Underwear
9	Violence
10	Visually Disturbing
11	Drugs & Tobacco
12	Alcohol
13	Rude Gestures
14	Gambling
15	Hate Symbols
17	GRAPHIC
18	HARASSMENT_OR_ABUSE
19	SEXUAL
20	VIOLENCE_OR_THREAT
21	INSULT
22	PROFANITY
23	EMAIL
24	LINK
25	PHONE
26	ADDRESS
16	Person detected in image
28	Low Confidence / Ambiguous Content
\.


--
-- Data for Name: moderation_infractions; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.moderation_infractions (id, user_id, session_id, reason, active, created_at, updated_at, quarantined_on) FROM stdin;
\.


--
-- Data for Name: moderation_rules; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.moderation_rules (id, name, description) FROM stdin;
\.


--
-- Data for Name: moderation_rule_actions; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.moderation_rule_actions (rule_id, action_id) FROM stdin;
\.


--
-- Data for Name: moderation_rules_flags; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.moderation_rules_flags (flag_id, rule_id) FROM stdin;
\.


--
-- Data for Name: moderation_type; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.moderation_type (id, name) FROM stdin;
1	contextual
2	realtime_image
3	image_upload
\.


--
-- Data for Name: moderation_settings; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.moderation_settings (moderation_type, moderation_category_id, threshold, penalty_weight, id) FROM stdin;
contextual	1	0.75	0	1
contextual	2	0.75	0	2
contextual	3	0.75	0	3
contextual	4	0.75	0	4
contextual	5	0.75	0	5
realtime_image	6	0.75	0	6
realtime_image	7	0.75	0	7
realtime_image	8	0.75	0	8
realtime_image	9	0.75	0	9
realtime_image	10	0.75	0	10
realtime_image	17	0.85	0	11
realtime_image	18	0.85	0	12
realtime_image	19	0.85	0	13
realtime_image	20	0.85	0	14
realtime_image	16	0.75	0	15
realtime_image	23	0.85	0	16
realtime_image	24	0.85	0	17
realtime_image	25	0.85	0	18
realtime_image	26	0.85	0	19
realtime_image	2	0.85	0	20
realtime_image	11	0.75	0	21
realtime_image	12	0.75	0	22
realtime_image	13	0.75	0	23
realtime_image	14	0.75	0	24
realtime_image	15	0.75	0	25
realtime_image	21	0.85	0	26
realtime_image	22	0.85	0	27
realtime_image	28	0.50	0	28
image_upload	2	0.85	1	29
image_upload	6	0.75	10	30
image_upload	7	0.75	10	31
image_upload	8	0.75	10	32
image_upload	9	0.75	10	33
image_upload	10	0.75	10	34
image_upload	11	0.75	1	35
image_upload	12	0.75	4	36
image_upload	13	0.85	1	37
image_upload	14	0.75	1	38
image_upload	15	0.75	1	39
image_upload	17	0.75	10	40
image_upload	18	0.75	10	41
image_upload	19	0.75	10	42
image_upload	20	0.75	10	43
image_upload	21	0.85	1	44
image_upload	22	0.85	1	45
image_upload	23	0.85	4	46
image_upload	24	0.85	4	47
image_upload	25	0.85	4	48
image_upload	26	0.85	4	49
image_upload	16	0.75	10	50
image_upload	28	0.75	0	51
\.


--
-- Data for Name: muted_users_subject_alerts; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.muted_users_subject_alerts (user_id, subject_id, created_at) FROM stdin;
\.


--
-- Data for Name: notification_methods; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.notification_methods (id, method, created_at, updated_at) FROM stdin;
1	sms	2024-08-28 00:28:44.027578+00	2024-08-28 00:28:44.027578+00
2	push	2024-08-28 00:28:44.027939+00	2024-08-28 00:28:44.027939+00
3	voice	2024-08-28 00:28:44.028174+00	2024-08-28 00:28:44.028174+00
4	email	2024-08-28 00:28:44.0284+00	2024-08-28 00:28:44.0284+00
\.


--
-- Data for Name: notification_priority_groups; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.notification_priority_groups (id, name, priority, created_at, updated_at) FROM stdin;
1	follow-up	-1	2024-08-28 00:28:44.028701+00	2024-08-28 00:28:44.028701+00
11	LEGACY: Regular volunteers - not notified in the last 7 days	-1	2024-08-28 00:28:44.031239+00	2024-08-28 00:28:44.031239+00
12	LEGACY: Partner volunteers - not notified in the last 7 days	-1	2024-08-28 00:28:44.03151+00	2024-08-28 00:28:44.03151+00
13	LEGACY: Partner volunteers - not notified in the last 3 days	-1	2024-08-28 00:28:44.031773+00	2024-08-28 00:28:44.031773+00
14	LEGACY: All volunteers - not notified in the last 15 mins who don't have "high level subjects"	-1	2024-08-28 00:28:44.03202+00	2024-08-28 00:28:44.03202+00
15	LEGACY: Mizuho and Atlassian volunteers - Not notified in last 3 days	-1	2024-08-28 00:28:44.032277+00	2024-08-28 00:28:44.032277+00
16	LEGACY: null	-1	2024-08-28 00:28:44.032491+00	2024-08-28 00:28:44.032491+00
2	Partner volunteers - not notified in the last 3 days AND they don't have "high level subjects"	20	2024-08-28 00:28:44.029084+00	2024-08-28 00:28:44.087159+00
3	Regular volunteers - not notified in the last 3 days AND they don't have "high level subjects"	30	2024-08-28 00:28:44.029325+00	2024-08-28 00:28:44.087159+00
4	Partner volunteers - not notified in the last 24 hours AND they don't have "high level subjects"	40	2024-08-28 00:28:44.029564+00	2024-08-28 00:28:44.087159+00
5	Regular volunteers - not notified in the last 24 hours AND they don't have "high level subjects"	50	2024-08-28 00:28:44.029789+00	2024-08-28 00:28:44.087159+00
6	All volunteers - not notified in the last 24 hours	60	2024-08-28 00:28:44.029981+00	2024-08-28 00:28:44.087159+00
7	All volunteers - not notified in the last 60 mins	70	2024-08-28 00:28:44.030252+00	2024-08-28 00:28:44.087159+00
8	All volunteers - not notified in the last 15 mins	80	2024-08-28 00:28:44.030474+00	2024-08-28 00:28:44.087159+00
9	Verizon volunteers - not notified in the last 24 hours AND they don't have "high level subjects"	90	2024-08-28 00:28:44.030729+00	2024-08-28 00:28:44.087159+00
10	Verizon volunteers - not notified in the last 3 days AND they don't have "high level subjects"	100	2024-08-28 00:28:44.030984+00	2024-08-28 00:28:44.087159+00
17	Favorite volunteers - not notified in the last 15 mins	10	2024-08-28 00:28:44.087159+00	2024-08-28 00:28:44.087159+00
18	Associated partner volunteers - not notified in the last 24 hours AND they don't have "high level subjects"	85	2024-08-28 00:28:44.101139+00	2024-08-28 00:28:44.101139+00
19	Associated partner volunteers - not notified in the last 3 days AND they don't have "high level subjects"	95	2024-08-28 00:28:44.101139+00	2024-08-28 00:28:44.101139+00
20	Favorite volunteers	10	2025-10-10 19:23:22.32625+00	2025-10-10 19:23:22.32625+00
21	Associated partner volunteers	20	2025-10-10 19:23:22.32625+00	2025-10-10 19:23:22.32625+00
22	Regular volunteers	30	2025-10-10 19:23:22.32625+00	2025-10-10 19:23:22.32625+00
\.


--
-- Data for Name: notification_types; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.notification_types (id, type, created_at, updated_at) FROM stdin;
1	initial	2024-08-28 00:28:44.026816+00	2024-08-28 00:28:44.026816+00
2	followup	2024-08-28 00:28:44.027189+00	2024-08-28 00:28:44.027189+00
\.


--
-- Data for Name: notifications; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.notifications (id, user_id, sent_at, type_id, method_id, priority_group_id, successful, session_id, message_carrier_id, created_at, updated_at, mongo_id, email_template_id) FROM stdin;
\.


--
-- Data for Name: nths_actions; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_actions (id, name, created_at) FROM stdin;
1	NAMED YOUR TEAM	2026-01-29 20:30:00.05419+00
2	REVIEWED RESOURCES	2026-01-29 20:30:00.05419+00
3	ATTENDED ORIENTATION	2026-01-29 20:30:00.05419+00
4	MARKED SCHOOL AFFILIATION IN PROGRESS	2026-02-03 19:39:46.025817+00
5	SUBMITTED ADVISOR CONTACT INFO	2026-02-03 19:39:46.025817+00
6	ADVISOR VERIFIED	2026-02-03 19:39:46.025817+00
7	SCHOOL AFFILIATION DENIED	2026-02-03 19:39:46.025817+00
8	OPTED OUT	2026-02-10 19:55:37.065185+00
9	RECRUITMENT SPRINT	2026-08-27 14:52:12.275871+00
\.


--
-- Data for Name: nths_groups; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_groups (id, name, key, created_at, updated_at, invite_code, receiving_coordinator_support, closed_at) FROM stdin;
\.


--
-- Data for Name: nths_advisors; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_advisors (id, nths_group_id, first_name, last_name, email, phone, phone_extension, title, verified, created_at, updated_at, school_id) FROM stdin;
\.


--
-- Data for Name: nths_candidate_applications; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_candidate_applications (id, user_id, status, denied_notes, created_at, updated_at, school_id, unlisted_school, form_version, responses, decided_at, activated_at) FROM stdin;
\.


--
-- Data for Name: nths_chapter_statuses; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_chapter_statuses (id, name, created_at) FROM stdin;
1	PENDING	2026-02-25 16:18:13.923783+00
2	OFFICIAL	2026-02-25 16:18:13.923783+00
3	FAILED	2026-02-25 16:18:13.923783+00
\.


--
-- Data for Name: nths_chapters_statuses; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_chapters_statuses (nths_group_id, nths_chapter_status_id, created_at) FROM stdin;
\.


--
-- Data for Name: nths_group_actions; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_group_actions (id, nths_group_id, nths_action_id, created_at) FROM stdin;
\.


--
-- Data for Name: nths_group_checklist_item_progress; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_group_checklist_item_progress (id, nths_group_id, item_key, status, updated_by_user_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: nths_group_roles; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_group_roles (id, name) FROM stdin;
1	admin
2	member
\.


--
-- Data for Name: nths_group_member_roles; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_group_member_roles (user_id, nths_group_id, role_id, updated_at) FROM stdin;
\.


--
-- Data for Name: nths_group_member_title_histories; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_group_member_title_histories (id, nths_group_id, user_id, title, recorded_at) FROM stdin;
\.


--
-- Data for Name: nths_group_members; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_group_members (nths_group_id, user_id, title, joined_at, updated_at, deactivated_at) FROM stdin;
\.


--
-- Data for Name: nths_group_renewal_candidates; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_group_renewal_candidates (id, nths_group_id, school_year_starts_on, user_id, commitments, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: nths_school_affiliation_statuses; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_school_affiliation_statuses (id, name, created_at) FROM stdin;
1	PENDING_SCHOOL_AFFILIATION	2026-02-03 19:53:33.966404+00
2	PENDING_UPCHIEVE_VERIFICATION	2026-02-03 19:53:33.966404+00
3	AFFILIATED	2026-02-03 19:53:33.966404+00
4	DENIED	2026-02-03 19:53:33.966404+00
5	OPTED_OUT	2026-02-04 20:11:53.329958+00
6	UNAFFILIATED	2026-08-19 10:55:28.804423+00
\.


--
-- Data for Name: nths_group_school_affiliation; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.nths_group_school_affiliation (nths_group_id, nths_school_affiliation_status_id, created_at, updated_at, school_id, released_at) FROM stdin;
\.


--
-- Data for Name: parents_guardians; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.parents_guardians (id, email, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: student_partner_org_sites; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.student_partner_org_sites (id, name, student_partner_org_id, created_at, updated_at) FROM stdin;
01919662-87f5-aa97-e107-b2e537409c85	Brooklyn	01919662-87dc-1b9c-e053-326c64a2edbc	2024-08-28 00:28:45.42988+00	2024-08-28 00:28:45.42988+00
01919662-87f5-4c6a-507e-0887e65ba6c7	Denver	01919662-87dc-1b9c-e053-326c64a2edbc	2024-08-28 00:28:45.430597+00	2024-08-28 00:28:45.430597+00
01919662-87f5-ff78-938f-0a96942eb02f	Oakland	01919662-87dc-1b9c-e053-326c64a2edbc	2024-08-28 00:28:45.431046+00	2024-08-28 00:28:45.431046+00
\.


--
-- Data for Name: student_profiles; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.student_profiles (user_id, college, school_id, postal_code, student_partner_org_user_id, student_partner_org_id, student_partner_org_site_id, created_at, updated_at) FROM stdin;
01919662-885c-d39a-1749-5aaf18cf5d3b	\N	01919662-87fb-76b3-54f8-db306e73e181	\N	\N	\N	\N	2024-08-28 00:28:45.536635+00	2024-08-28 00:28:45.536635+00
01919662-885c-2fca-264b-9558f5b20fe4	\N	01919662-87fb-d63d-788d-7417e752f5d0	\N	\N	01919662-87dc-1b9c-e053-326c64a2edbc	\N	2024-08-28 00:28:45.537324+00	2024-08-28 00:28:45.537324+00
01919662-885c-a174-3088-998111f7cc80	\N	\N	\N	\N	01919662-87dc-5824-8bf6-e5e408bf6f40	\N	2024-08-28 00:28:45.537793+00	2024-08-28 00:28:45.537793+00
019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	\N	01919662-87fb-76b3-54f8-db306e73e181	00000	\N	\N	\N	2026-05-18 21:28:37.66987+00	2026-05-18 21:28:37.66987+00
\.


--
-- Data for Name: parents_guardians_students; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.parents_guardians_students (parents_guardians_id, students_id) FROM stdin;
\.


--
-- Data for Name: pending_roster; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.pending_roster (id, class_id, clever_student_id, user_id, first_name, last_name, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: photo_id_statuses; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.photo_id_statuses (id, name, created_at, updated_at) FROM stdin;
1	approved	2024-08-28 00:28:43.734099+00	2024-08-28 00:28:43.734099+00
2	submitted	2024-08-28 00:28:43.73452+00	2024-08-28 00:28:43.73452+00
3	rejected	2024-08-28 00:28:43.734816+00	2024-08-28 00:28:43.734816+00
4	empty	2024-08-28 00:28:43.735101+00	2024-08-28 00:28:43.735101+00
\.


--
-- Data for Name: pre_session_surveys; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.pre_session_surveys (id, response_data, session_id, user_id, created_at, updated_at, mongo_id) FROM stdin;
\.


--
-- Data for Name: progress_report_analysis_types; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.progress_report_analysis_types (id, name, created_at, updated_at) FROM stdin;
1	single	2024-08-28 00:28:44.175153+00	2024-08-28 00:28:44.175153+00
2	group	2024-08-28 00:28:44.175153+00	2024-08-28 00:28:44.175153+00
\.


--
-- Data for Name: progress_report_prompts; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.progress_report_prompts (id, subject_id, prompt, active, created_at, updated_at) FROM stdin;
1	25	Analyze transcripts from a series of high school reading tutoring sessions involving the same student. \n    Predict the topics for the student's next quiz and assess their likely performance. \n    Highlight the areas where the student is expected to excel, \n    based on the dialogue and editor content provided in each session. \n    The format of the transcripts is:\n\n    Session:\n    [hh:mm:ss] Tutor: {message}\n    [hh:mm:ss] Student: {message}\n\n    Editor:\n    {editorContent}\n\n    The editor content is a JSON representation of a Quill Editor document in Quill's Delta format. \n    The Delta format is a series of operations applied to the document. \n    Both the student and the tutor can commit operations. You will not know the author of an operation, \n    although you can assume that students insert the early original content into the document; \n    tutors may make edits intended to represent annotations, corrections, examples, and other kinds of feedback; \n    and students may make additional edits to respond to the tutor's feedback. \n\n    {{responseInstructions}}	t	2024-08-28 00:28:44.178196+00	2024-08-28 00:28:44.178196+00
\.


--
-- Data for Name: progress_report_statuses; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.progress_report_statuses (id, name, created_at, updated_at) FROM stdin;
1	pending	2024-08-28 00:28:44.175153+00	2024-08-28 00:28:44.175153+00
2	processing	2024-08-28 00:28:44.175153+00	2024-08-28 00:28:44.175153+00
3	error	2024-08-28 00:28:44.175153+00	2024-08-28 00:28:44.175153+00
4	complete	2024-08-28 00:28:44.175153+00	2024-08-28 00:28:44.175153+00
\.


--
-- Data for Name: progress_reports; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.progress_reports (id, user_id, status_id, created_at, updated_at, read_at, prompt_id) FROM stdin;
\.


--
-- Data for Name: progress_report_concepts; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.progress_report_concepts (id, name, description, grade, progress_report_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: progress_report_focus_areas; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.progress_report_focus_areas (id, name, display_name, created_at, updated_at) FROM stdin;
1	strength	Strength	2024-08-28 00:28:44.175153+00	2024-08-28 00:28:44.175153+00
2	practiceArea	Practice Area	2024-08-28 00:28:44.175153+00	2024-08-28 00:28:44.175153+00
\.


--
-- Data for Name: progress_report_info_types; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.progress_report_info_types (id, name, created_at, updated_at) FROM stdin;
1	recommendation	2024-08-28 00:28:44.175153+00	2024-08-28 00:28:44.175153+00
2	reason	2024-08-28 00:28:44.175153+00	2024-08-28 00:28:44.175153+00
\.


--
-- Data for Name: progress_report_concept_details; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.progress_report_concept_details (id, content, progress_report_concept_id, progress_report_focus_area_id, progress_report_info_type_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: progress_report_sessions; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.progress_report_sessions (progress_report_id, session_id, progress_report_analysis_type_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: progress_report_summaries; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.progress_report_summaries (id, summary, overall_grade, progress_report_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: progress_report_summary_details; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.progress_report_summary_details (id, content, progress_report_summary_id, progress_report_focus_area_id, progress_report_info_type_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: push_tokens; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.push_tokens (id, user_id, token, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: question_tags; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.question_tags (id, name, created_at, updated_at) FROM stdin;
1	mattering	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
2	belonging	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
3	confidence	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
\.


--
-- Data for Name: question_types; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.question_types (id, name, created_at, updated_at) FROM stdin;
1	multiple choice	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
2	check box	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
3	free response	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
4	number	2025-05-23 19:02:00.90109+00	2025-05-23 19:02:00.90109+00
\.


--
-- Data for Name: queue_waiting_spans; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.queue_waiting_spans (id, user_id, joined_at, left_at, leave_reason, created_at) FROM stdin;
\.


--
-- Data for Name: quizzes; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.quizzes (id, name, created_at, updated_at, active, questions_per_subcategory) FROM stdin;
14	collegeCounseling	2024-08-28 00:28:43.753088+00	2024-08-28 00:28:44.154065+00	t	1
2	statistics	2024-08-28 00:28:43.749337+00	2024-08-28 00:28:44.16973+00	t	1
4	biology	2024-08-28 00:28:43.75006+00	2024-08-28 00:28:44.16973+00	t	1
5	chemistry	2024-08-28 00:28:43.750356+00	2024-08-28 00:28:44.16973+00	t	1
6	physicsOne	2024-08-28 00:28:43.750645+00	2024-08-28 00:28:44.16973+00	t	1
7	physicsTwo	2024-08-28 00:28:43.750954+00	2024-08-28 00:28:44.16973+00	t	1
8	environmentalScience	2024-08-28 00:28:43.751241+00	2024-08-28 00:28:44.16973+00	t	1
12	satMath	2024-08-28 00:28:43.752473+00	2024-08-28 00:28:44.16973+00	t	1
13	satReading	2024-08-28 00:28:43.75279+00	2024-08-28 00:28:44.16973+00	t	1
17	algebraTwo	2024-08-28 00:28:43.753965+00	2024-08-28 00:28:44.16973+00	t	1
20	calculusAB	2024-08-28 00:28:43.754856+00	2024-08-28 00:28:44.16973+00	t	1
21	calculusBC	2024-08-28 00:28:43.755149+00	2024-08-28 00:28:44.16973+00	t	1
23	reading	2024-08-28 00:28:43.755715+00	2024-08-28 00:28:44.16973+00	t	1
24	anatomy	2024-08-28 00:28:43.75603+00	2024-08-28 00:28:44.16973+00	t	1
30	essayPlanning	2024-08-28 00:28:43.757754+00	2024-08-28 00:28:44.16973+00	t	1
31	essayFeedback	2024-08-28 00:28:43.758058+00	2024-08-28 00:28:44.16973+00	t	1
32	usHistory	2024-08-28 00:28:44.11297+00	2024-08-28 00:28:44.16973+00	t	1
15	humanitiesEssays	2024-08-28 00:28:43.75338+00	2024-08-28 00:28:44.16973+00	f	1
1	prealgebra	2024-08-28 00:28:43.748908+00	2024-08-28 00:28:44.16973+00	t	2
3	geometry	2024-08-28 00:28:43.749622+00	2024-08-28 00:28:44.16973+00	t	2
16	algebraOne	2024-08-28 00:28:43.753668+00	2024-08-28 00:28:44.16973+00	t	2
18	trigonometry	2024-08-28 00:28:43.754249+00	2024-08-28 00:28:44.16973+00	t	2
19	precalculus	2024-08-28 00:28:43.754572+00	2024-08-28 00:28:44.16973+00	t	2
25	financialAid	2024-08-28 00:28:43.756354+00	2024-08-28 00:28:44.16973+00	t	2
26	applicationEssays	2024-08-28 00:28:43.756669+00	2024-08-28 00:28:44.16973+00	t	2
27	collegeApps	2024-08-28 00:28:43.756941+00	2024-08-28 00:28:44.16973+00	t	2
28	collegeList	2024-08-28 00:28:43.757229+00	2024-08-28 00:28:44.16973+00	t	2
29	collegePrep	2024-08-28 00:28:43.757486+00	2024-08-28 00:28:44.16973+00	t	2
10	applications	2024-08-28 00:28:43.75191+00	2024-08-28 00:28:44.16973+00	f	2
9	essays	2024-08-28 00:28:43.751596+00	2024-08-28 00:28:44.16973+00	f	3
11	planning	2024-08-28 00:28:43.752204+00	2024-08-28 00:28:44.16973+00	f	4
22	upchieve101	2024-08-28 00:28:43.755436+00	2024-08-28 00:28:44.16973+00	t	27
33	coachingStrategies	2025-08-18 21:59:53.736051+00	2025-08-18 21:59:53.736051+00	t	3
34	academicIntegrity	2025-08-18 21:59:53.736051+00	2025-08-18 21:59:53.736051+00	t	3
35	dei	2025-08-18 21:59:53.736051+00	2025-08-18 21:59:53.736051+00	t	3
36	communitySafety	2025-08-18 21:59:53.736051+00	2025-08-18 21:59:53.736051+00	t	3
37	worldHistory	2026-07-15 13:51:40.341892+00	2026-07-15 13:51:40.341892+00	t	1
\.


--
-- Data for Name: quiz_certification_grants; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.quiz_certification_grants (quiz_id, certification_id, created_at, updated_at) FROM stdin;
1	1	2024-08-28 00:28:44.00318+00	2024-08-28 00:28:44.00318+00
2	2	2024-08-28 00:28:44.003596+00	2024-08-28 00:28:44.003596+00
3	3	2024-08-28 00:28:44.003894+00	2024-08-28 00:28:44.003894+00
4	4	2024-08-28 00:28:44.004184+00	2024-08-28 00:28:44.004184+00
5	5	2024-08-28 00:28:44.0046+00	2024-08-28 00:28:44.0046+00
6	6	2024-08-28 00:28:44.004878+00	2024-08-28 00:28:44.004878+00
7	7	2024-08-28 00:28:44.005159+00	2024-08-28 00:28:44.005159+00
8	8	2024-08-28 00:28:44.005507+00	2024-08-28 00:28:44.005507+00
9	9	2024-08-28 00:28:44.005772+00	2024-08-28 00:28:44.005772+00
10	10	2024-08-28 00:28:44.006036+00	2024-08-28 00:28:44.006036+00
11	11	2024-08-28 00:28:44.006274+00	2024-08-28 00:28:44.006274+00
12	12	2024-08-28 00:28:44.006535+00	2024-08-28 00:28:44.006535+00
13	13	2024-08-28 00:28:44.006812+00	2024-08-28 00:28:44.006812+00
14	11	2024-08-28 00:28:44.007115+00	2024-08-28 00:28:44.007115+00
14	10	2024-08-28 00:28:44.007362+00	2024-08-28 00:28:44.007362+00
15	15	2024-08-28 00:28:44.007594+00	2024-08-28 00:28:44.007594+00
17	16	2024-08-28 00:28:44.007817+00	2024-08-28 00:28:44.007817+00
17	17	2024-08-28 00:28:44.008067+00	2024-08-28 00:28:44.008067+00
17	1	2024-08-28 00:28:44.008301+00	2024-08-28 00:28:44.008301+00
16	16	2024-08-28 00:28:44.008563+00	2024-08-28 00:28:44.008563+00
16	1	2024-08-28 00:28:44.008808+00	2024-08-28 00:28:44.008808+00
18	18	2024-08-28 00:28:44.00907+00	2024-08-28 00:28:44.00907+00
19	16	2024-08-28 00:28:44.009331+00	2024-08-28 00:28:44.009331+00
19	17	2024-08-28 00:28:44.009586+00	2024-08-28 00:28:44.009586+00
19	1	2024-08-28 00:28:44.009848+00	2024-08-28 00:28:44.009848+00
19	18	2024-08-28 00:28:44.010116+00	2024-08-28 00:28:44.010116+00
19	19	2024-08-28 00:28:44.010376+00	2024-08-28 00:28:44.010376+00
20	16	2024-08-28 00:28:44.010739+00	2024-08-28 00:28:44.010739+00
20	17	2024-08-28 00:28:44.010971+00	2024-08-28 00:28:44.010971+00
20	1	2024-08-28 00:28:44.01119+00	2024-08-28 00:28:44.01119+00
20	18	2024-08-28 00:28:44.011472+00	2024-08-28 00:28:44.011472+00
20	19	2024-08-28 00:28:44.011701+00	2024-08-28 00:28:44.011701+00
20	20	2024-08-28 00:28:44.011951+00	2024-08-28 00:28:44.011951+00
21	16	2024-08-28 00:28:44.012208+00	2024-08-28 00:28:44.012208+00
21	17	2024-08-28 00:28:44.012452+00	2024-08-28 00:28:44.012452+00
21	1	2024-08-28 00:28:44.012681+00	2024-08-28 00:28:44.012681+00
21	18	2024-08-28 00:28:44.012916+00	2024-08-28 00:28:44.012916+00
21	19	2024-08-28 00:28:44.013141+00	2024-08-28 00:28:44.013141+00
21	20	2024-08-28 00:28:44.013447+00	2024-08-28 00:28:44.013447+00
21	21	2024-08-28 00:28:44.013681+00	2024-08-28 00:28:44.013681+00
23	22	2024-08-28 00:28:44.089401+00	2024-08-28 00:28:44.089401+00
32	23	2024-08-28 00:28:44.11297+00	2024-08-28 00:28:44.11297+00
29	24	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.14612+00
28	25	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.14612+00
27	26	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.14612+00
26	27	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.14612+00
25	28	2024-08-28 00:28:44.14612+00	2024-08-28 00:28:44.14612+00
30	29	2024-08-28 00:28:44.157676+00	2024-08-28 00:28:44.157676+00
31	30	2024-08-28 00:28:44.157676+00	2024-08-28 00:28:44.157676+00
33	31	2025-08-18 21:59:53.751421+00	2025-08-18 21:59:53.751421+00
34	32	2025-08-18 21:59:53.751421+00	2025-08-18 21:59:53.751421+00
35	33	2025-08-18 21:59:53.751421+00	2025-08-18 21:59:53.751421+00
36	34	2025-08-18 21:59:53.751421+00	2025-08-18 21:59:53.751421+00
37	35	2026-07-15 13:51:40.34336+00	2026-07-15 13:51:40.34336+00
\.


--
-- Data for Name: quiz_subcategories; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.quiz_subcategories (id, name, quiz_id, created_at, updated_at) FROM stdin;
1	numbers	1	2024-08-28 00:28:43.759175+00	2024-08-28 00:28:43.759175+00
2	arithmetic properties	1	2024-08-28 00:28:43.760184+00	2024-08-28 00:28:43.760184+00
3	exponents	1	2024-08-28 00:28:43.760784+00	2024-08-28 00:28:43.760784+00
4	exponents and radicals	1	2024-08-28 00:28:43.761441+00	2024-08-28 00:28:43.761441+00
5	polynomials	1	2024-08-28 00:28:43.762134+00	2024-08-28 00:28:43.762134+00
6	fractions	1	2024-08-28 00:28:43.762764+00	2024-08-28 00:28:43.762764+00
7	linear equations	16	2024-08-28 00:28:43.763887+00	2024-08-28 00:28:43.763887+00
8	rational exponents and radicals	16	2024-08-28 00:28:43.764464+00	2024-08-28 00:28:43.764464+00
9	application of linear equations	16	2024-08-28 00:28:43.765129+00	2024-08-28 00:28:43.765129+00
10	two variable equations	16	2024-08-28 00:28:43.765745+00	2024-08-28 00:28:43.765745+00
11	rational expressions	16	2024-08-28 00:28:43.766377+00	2024-08-28 00:28:43.766377+00
12	complex numbers	16	2024-08-28 00:28:43.767033+00	2024-08-28 00:28:43.767033+00
13	functions_domain_range	17	2024-08-28 00:28:43.767695+00	2024-08-28 00:28:43.767695+00
14	higher_degree_polynomials	17	2024-08-28 00:28:43.768351+00	2024-08-28 00:28:43.768351+00
15	square_root_equations	17	2024-08-28 00:28:43.768967+00	2024-08-28 00:28:43.768967+00
16	roots_of_polynomials	17	2024-08-28 00:28:43.769597+00	2024-08-28 00:28:43.769597+00
17	multiply_polynomials_binomial	17	2024-08-28 00:28:43.770252+00	2024-08-28 00:28:43.770252+00
18	rational_radical_absolute	17	2024-08-28 00:28:43.770977+00	2024-08-28 00:28:43.770977+00
19	logarithms_properties	17	2024-08-28 00:28:43.771616+00	2024-08-28 00:28:43.771616+00
20	rational_expressions	17	2024-08-28 00:28:43.772357+00	2024-08-28 00:28:43.772357+00
21	systems_of_linear_equations	17	2024-08-28 00:28:43.772945+00	2024-08-28 00:28:43.772945+00
22	arithmetic_and_geometric_sequences	17	2024-08-28 00:28:43.773807+00	2024-08-28 00:28:43.773807+00
23	functions_domain	17	2024-08-28 00:28:43.774396+00	2024-08-28 00:28:43.774396+00
24	solving_linear_equations	17	2024-08-28 00:28:43.77509+00	2024-08-28 00:28:43.77509+00
25	function_transformations_shifts	17	2024-08-28 00:28:43.775936+00	2024-08-28 00:28:43.775936+00
26	graphing_quadratic_functions	17	2024-08-28 00:28:43.776633+00	2024-08-28 00:28:43.776633+00
27	exponential_functions_growth	17	2024-08-28 00:28:43.777239+00	2024-08-28 00:28:43.777239+00
28	rounding_and_scientific_notation	17	2024-08-28 00:28:43.777924+00	2024-08-28 00:28:43.777924+00
29	square root_equations_quadratic	17	2024-08-28 00:28:43.778592+00	2024-08-28 00:28:43.778592+00
30	advanced_factoring_techniques	17	2024-08-28 00:28:43.779201+00	2024-08-28 00:28:43.779201+00
31	congruence and similarity	3	2024-08-28 00:28:43.779864+00	2024-08-28 00:28:43.779864+00
32	vertices	3	2024-08-28 00:28:43.780507+00	2024-08-28 00:28:43.780507+00
33	angles	3	2024-08-28 00:28:43.781246+00	2024-08-28 00:28:43.781246+00
34	circles	3	2024-08-28 00:28:43.781846+00	2024-08-28 00:28:43.781846+00
35	triangles	3	2024-08-28 00:28:43.782486+00	2024-08-28 00:28:43.782486+00
36	rectangles	3	2024-08-28 00:28:43.78328+00	2024-08-28 00:28:43.78328+00
37	angles	18	2024-08-28 00:28:43.783954+00	2024-08-28 00:28:43.783954+00
38	triangles	18	2024-08-28 00:28:43.784598+00	2024-08-28 00:28:43.784598+00
39	right triangles	18	2024-08-28 00:28:43.785211+00	2024-08-28 00:28:43.785211+00
40	quadrants	18	2024-08-28 00:28:43.785804+00	2024-08-28 00:28:43.785804+00
41	radians	18	2024-08-28 00:28:43.786489+00	2024-08-28 00:28:43.786489+00
42	unit circles	18	2024-08-28 00:28:43.787221+00	2024-08-28 00:28:43.787221+00
43	inequalities	18	2024-08-28 00:28:43.787888+00	2024-08-28 00:28:43.787888+00
44	representing data numerically	2	2024-08-28 00:28:43.788489+00	2024-08-28 00:28:43.788489+00
45	representing data graphically	2	2024-08-28 00:28:43.789124+00	2024-08-28 00:28:43.789124+00
46	two means	2	2024-08-28 00:28:43.789759+00	2024-08-28 00:28:43.789759+00
47	two proportions	2	2024-08-28 00:28:43.790381+00	2024-08-28 00:28:43.790381+00
48	levels of measurement	2	2024-08-28 00:28:43.791077+00	2024-08-28 00:28:43.791077+00
49	types of sampling	2	2024-08-28 00:28:43.791744+00	2024-08-28 00:28:43.791744+00
50	finding probability	2	2024-08-28 00:28:43.792404+00	2024-08-28 00:28:43.792404+00
51	finding x from z score	2	2024-08-28 00:28:43.793198+00	2024-08-28 00:28:43.793198+00
52	z score	2	2024-08-28 00:28:43.793877+00	2024-08-28 00:28:43.793877+00
53	basic set operations	2	2024-08-28 00:28:43.794484+00	2024-08-28 00:28:43.794484+00
54	compound events	2	2024-08-28 00:28:43.795079+00	2024-08-28 00:28:43.795079+00
55	conditional probability	2	2024-08-28 00:28:43.79577+00	2024-08-28 00:28:43.79577+00
56	independent probability	2	2024-08-28 00:28:43.796441+00	2024-08-28 00:28:43.796441+00
57	permutations and combinations	2	2024-08-28 00:28:43.797063+00	2024-08-28 00:28:43.797063+00
58	random variables distributions	2	2024-08-28 00:28:43.797681+00	2024-08-28 00:28:43.797681+00
59	relationships between variables	2	2024-08-28 00:28:43.798349+00	2024-08-28 00:28:43.798349+00
60	confidence intervals	2	2024-08-28 00:28:43.799017+00	2024-08-28 00:28:43.799017+00
61	interpreting pvalue	2	2024-08-28 00:28:43.799611+00	2024-08-28 00:28:43.799611+00
62	finding the test statistic	2	2024-08-28 00:28:43.800188+00	2024-08-28 00:28:43.800188+00
63	rectangular coordinates	19	2024-08-28 00:28:43.800823+00	2024-08-28 00:28:43.800823+00
64	linear inequalities	19	2024-08-28 00:28:43.801414+00	2024-08-28 00:28:43.801414+00
65	functions	19	2024-08-28 00:28:43.802156+00	2024-08-28 00:28:43.802156+00
66	rational exponents	19	2024-08-28 00:28:43.802716+00	2024-08-28 00:28:43.802716+00
67	quadratic functions	19	2024-08-28 00:28:43.803355+00	2024-08-28 00:28:43.803355+00
68	logarithms and exponents	19	2024-08-28 00:28:43.804098+00	2024-08-28 00:28:43.804098+00
69	absolute extrema	20	2024-08-28 00:28:43.804704+00	2024-08-28 00:28:43.804704+00
70	antiderivatives	20	2024-08-28 00:28:43.805301+00	2024-08-28 00:28:43.805301+00
71	area between curves	20	2024-08-28 00:28:43.805858+00	2024-08-28 00:28:43.805858+00
72	chain rule	20	2024-08-28 00:28:43.806405+00	2024-08-28 00:28:43.806405+00
73	concavity	20	2024-08-28 00:28:43.806937+00	2024-08-28 00:28:43.806937+00
74	continuity	20	2024-08-28 00:28:43.807542+00	2024-08-28 00:28:43.807542+00
75	derivatives	20	2024-08-28 00:28:43.80809+00	2024-08-28 00:28:43.80809+00
76	differential equations	20	2024-08-28 00:28:43.808643+00	2024-08-28 00:28:43.808643+00
77	fundamental theorem	20	2024-08-28 00:28:43.809162+00	2024-08-28 00:28:43.809162+00
78	lhopitals rule	20	2024-08-28 00:28:43.809665+00	2024-08-28 00:28:43.809665+00
79	implicit differentiation	20	2024-08-28 00:28:43.810367+00	2024-08-28 00:28:43.810367+00
80	mean value theorem	20	2024-08-28 00:28:43.810902+00	2024-08-28 00:28:43.810902+00
81	optimization	20	2024-08-28 00:28:43.811383+00	2024-08-28 00:28:43.811383+00
82	reimann sums	20	2024-08-28 00:28:43.811947+00	2024-08-28 00:28:43.811947+00
83	related rates	20	2024-08-28 00:28:43.812469+00	2024-08-28 00:28:43.812469+00
84	relative extrema	20	2024-08-28 00:28:43.812993+00	2024-08-28 00:28:43.812993+00
85	absolute extrema	21	2024-08-28 00:28:43.813538+00	2024-08-28 00:28:43.813538+00
86	antiderivatives	21	2024-08-28 00:28:43.814054+00	2024-08-28 00:28:43.814054+00
87	area between curves	21	2024-08-28 00:28:43.814599+00	2024-08-28 00:28:43.814599+00
88	chain rule	21	2024-08-28 00:28:43.815136+00	2024-08-28 00:28:43.815136+00
89	derivatives	21	2024-08-28 00:28:43.815674+00	2024-08-28 00:28:43.815674+00
90	differential equations	21	2024-08-28 00:28:43.816224+00	2024-08-28 00:28:43.816224+00
91	fundamental theorem of calculus	21	2024-08-28 00:28:43.816789+00	2024-08-28 00:28:43.816789+00
92	implicit differentiation	21	2024-08-28 00:28:43.81736+00	2024-08-28 00:28:43.81736+00
93	infinite sequences	21	2024-08-28 00:28:43.817877+00	2024-08-28 00:28:43.817877+00
94	limits	21	2024-08-28 00:28:43.818501+00	2024-08-28 00:28:43.818501+00
95	integration by parts	21	2024-08-28 00:28:43.819031+00	2024-08-28 00:28:43.819031+00
96	mean value theorem	21	2024-08-28 00:28:43.819552+00	2024-08-28 00:28:43.819552+00
97	optimization	21	2024-08-28 00:28:43.82008+00	2024-08-28 00:28:43.82008+00
98	parametric	21	2024-08-28 00:28:43.820625+00	2024-08-28 00:28:43.820625+00
99	reimann sums	21	2024-08-28 00:28:43.821161+00	2024-08-28 00:28:43.821161+00
100	relative extrema	21	2024-08-28 00:28:43.821682+00	2024-08-28 00:28:43.821682+00
101	taylor polynomials	21	2024-08-28 00:28:43.822231+00	2024-08-28 00:28:43.822231+00
102	basic	9	2024-08-28 00:28:43.822792+00	2024-08-28 00:28:43.822792+00
103	commonapp	9	2024-08-28 00:28:43.823351+00	2024-08-28 00:28:43.823351+00
104	answer	9	2024-08-28 00:28:43.823905+00	2024-08-28 00:28:43.823905+00
105	dhistory	9	2024-08-28 00:28:43.824492+00	2024-08-28 00:28:43.824492+00
106	optional	9	2024-08-28 00:28:43.825055+00	2024-08-28 00:28:43.825055+00
107	supplemental	9	2024-08-28 00:28:43.825626+00	2024-08-28 00:28:43.825626+00
108	exam	11	2024-08-28 00:28:43.826302+00	2024-08-28 00:28:43.826302+00
109	type	11	2024-08-28 00:28:43.826828+00	2024-08-28 00:28:43.826828+00
110	LOR	11	2024-08-28 00:28:43.827366+00	2024-08-28 00:28:43.827366+00
111	basic	11	2024-08-28 00:28:43.827897+00	2024-08-28 00:28:43.827897+00
112	timeline	10	2024-08-28 00:28:43.828575+00	2024-08-28 00:28:43.828575+00
113	resume	10	2024-08-28 00:28:43.829238+00	2024-08-28 00:28:43.829238+00
114	schools	10	2024-08-28 00:28:43.829798+00	2024-08-28 00:28:43.829798+00
115	fees	10	2024-08-28 00:28:43.830395+00	2024-08-28 00:28:43.830395+00
116	FinAid	10	2024-08-28 00:28:43.830984+00	2024-08-28 00:28:43.830984+00
117	LOR	10	2024-08-28 00:28:43.831555+00	2024-08-28 00:28:43.831555+00
118	basic	10	2024-08-28 00:28:43.832234+00	2024-08-28 00:28:43.832234+00
119	biochemistry	4	2024-08-28 00:28:43.832813+00	2024-08-28 00:28:43.832813+00
120	the cell	4	2024-08-28 00:28:43.833401+00	2024-08-28 00:28:43.833401+00
121	cell division	4	2024-08-28 00:28:43.833989+00	2024-08-28 00:28:43.833989+00
122	cellular respiration	4	2024-08-28 00:28:43.834557+00	2024-08-28 00:28:43.834557+00
123	photosynthesis and plants	4	2024-08-28 00:28:43.835427+00	2024-08-28 00:28:43.835427+00
124	classical genetics	4	2024-08-28 00:28:43.836047+00	2024-08-28 00:28:43.836047+00
125	molecular genetics	4	2024-08-28 00:28:43.836644+00	2024-08-28 00:28:43.836644+00
126	animal behavior and physiology	4	2024-08-28 00:28:43.837293+00	2024-08-28 00:28:43.837293+00
127	ecology	4	2024-08-28 00:28:43.837958+00	2024-08-28 00:28:43.837958+00
128	human physiology and anatomy	4	2024-08-28 00:28:43.838681+00	2024-08-28 00:28:43.838681+00
129	evolution and taxonomy	4	2024-08-28 00:28:43.839211+00	2024-08-28 00:28:43.839211+00
130	chemical reactions	5	2024-08-28 00:28:43.839778+00	2024-08-28 00:28:43.839778+00
131	atoms, compounds, and ions	5	2024-08-28 00:28:43.840374+00	2024-08-28 00:28:43.840374+00
132	stoichiometry	5	2024-08-28 00:28:43.840939+00	2024-08-28 00:28:43.840939+00
133	electron structure of atoms	5	2024-08-28 00:28:43.841459+00	2024-08-28 00:28:43.841459+00
134	periodic table	5	2024-08-28 00:28:43.842015+00	2024-08-28 00:28:43.842015+00
135	chemical bonds	5	2024-08-28 00:28:43.842531+00	2024-08-28 00:28:43.842531+00
136	gases	5	2024-08-28 00:28:43.843038+00	2024-08-28 00:28:43.843038+00
137	states of matter and intermolecular forces	5	2024-08-28 00:28:43.843678+00	2024-08-28 00:28:43.843678+00
138	chemical equilibrium	5	2024-08-28 00:28:43.844208+00	2024-08-28 00:28:43.844208+00
139	acids and bases	5	2024-08-28 00:28:43.84476+00	2024-08-28 00:28:43.84476+00
140	buffers, titrations, and solubility equilibria	5	2024-08-28 00:28:43.84532+00	2024-08-28 00:28:43.84532+00
141	thermodynamics	5	2024-08-28 00:28:43.84586+00	2024-08-28 00:28:43.84586+00
142	redox reactions and electrochemistry	5	2024-08-28 00:28:43.846388+00	2024-08-28 00:28:43.846388+00
143	kinetics	5	2024-08-28 00:28:43.846987+00	2024-08-28 00:28:43.846987+00
144	nuclear chemistry	5	2024-08-28 00:28:43.847568+00	2024-08-28 00:28:43.847568+00
145	kinematics	5	2024-08-28 00:28:43.848155+00	2024-08-28 00:28:43.848155+00
146	kinematics	6	2024-08-28 00:28:43.84872+00	2024-08-28 00:28:43.84872+00
147	newton's laws	6	2024-08-28 00:28:43.849248+00	2024-08-28 00:28:43.849248+00
148	rotational mechanics	6	2024-08-28 00:28:43.849795+00	2024-08-28 00:28:43.849795+00
149	work and energy	6	2024-08-28 00:28:43.85028+00	2024-08-28 00:28:43.85028+00
150	momentum and collisions	6	2024-08-28 00:28:43.850817+00	2024-08-28 00:28:43.850817+00
151	thermodynamics	6	2024-08-28 00:28:43.851341+00	2024-08-28 00:28:43.851341+00
152	electrostatics	6	2024-08-28 00:28:43.851925+00	2024-08-28 00:28:43.851925+00
153	magnetism	6	2024-08-28 00:28:43.852401+00	2024-08-28 00:28:43.852401+00
154	waves and sound	6	2024-08-28 00:28:43.852855+00	2024-08-28 00:28:43.852855+00
155	refraction and reflection	6	2024-08-28 00:28:43.853371+00	2024-08-28 00:28:43.853371+00
156	gravity/gen relativity	6	2024-08-28 00:28:43.85388+00	2024-08-28 00:28:43.85388+00
157	Fluids - density and pressure	7	2024-08-28 00:28:43.854397+00	2024-08-28 00:28:43.854397+00
158	Fluids - dynamics	7	2024-08-28 00:28:43.85489+00	2024-08-28 00:28:43.85489+00
159	THD - Ideal Gases	7	2024-08-28 00:28:43.855399+00	2024-08-28 00:28:43.855399+00
160	thermodynamics	7	2024-08-28 00:28:43.85595+00	2024-08-28 00:28:43.85595+00
161	Electric Field	7	2024-08-28 00:28:43.856469+00	2024-08-28 00:28:43.856469+00
162	Electric Potential	7	2024-08-28 00:28:43.856981+00	2024-08-28 00:28:43.856981+00
163	Magnetic Fields	7	2024-08-28 00:28:43.857504+00	2024-08-28 00:28:43.857504+00
164	Magnetic Induction	7	2024-08-28 00:28:43.858046+00	2024-08-28 00:28:43.858046+00
165	Electromagnetic Waves	7	2024-08-28 00:28:43.858537+00	2024-08-28 00:28:43.858537+00
166	Optics - refraction and reflection	7	2024-08-28 00:28:43.859241+00	2024-08-28 00:28:43.859241+00
167	Quantum & Atomic Physics	7	2024-08-28 00:28:43.85985+00	2024-08-28 00:28:43.85985+00
168	dynamics 2	7	2024-08-28 00:28:43.860443+00	2024-08-28 00:28:43.860443+00
169	Electric Circuits	7	2024-08-28 00:28:43.860971+00	2024-08-28 00:28:43.860971+00
170	earth systems and resources	8	2024-08-28 00:28:43.861544+00	2024-08-28 00:28:43.861544+00
171	ecology	8	2024-08-28 00:28:43.862107+00	2024-08-28 00:28:43.862107+00
172	energy resources and consumption	8	2024-08-28 00:28:43.862642+00	2024-08-28 00:28:43.862642+00
173	global change	8	2024-08-28 00:28:43.86316+00	2024-08-28 00:28:43.86316+00
174	impact of human health and environment	8	2024-08-28 00:28:43.863664+00	2024-08-28 00:28:43.863664+00
175	interdependence of organisms	8	2024-08-28 00:28:43.864166+00	2024-08-28 00:28:43.864166+00
176	land and water resources and use	8	2024-08-28 00:28:43.864678+00	2024-08-28 00:28:43.864678+00
177	introduction to environmental science	8	2024-08-28 00:28:43.865167+00	2024-08-28 00:28:43.865167+00
178	natural biogeochemical cycles	8	2024-08-28 00:28:43.865699+00	2024-08-28 00:28:43.865699+00
179	pollution	8	2024-08-28 00:28:43.866219+00	2024-08-28 00:28:43.866219+00
180	populations	8	2024-08-28 00:28:43.866825+00	2024-08-28 00:28:43.866825+00
181	the atmosphere	8	2024-08-28 00:28:43.86731+00	2024-08-28 00:28:43.86731+00
182	upchieve	22	2024-08-28 00:28:43.867804+00	2024-08-28 00:28:43.867804+00
183	linear_equations	12	2024-08-28 00:28:43.868325+00	2024-08-28 00:28:43.868325+00
184	linear_inequalities	12	2024-08-28 00:28:43.868836+00	2024-08-28 00:28:43.868836+00
185	linear_functions	12	2024-08-28 00:28:43.86942+00	2024-08-28 00:28:43.86942+00
186	quadratic_problems	12	2024-08-28 00:28:43.870199+00	2024-08-28 00:28:43.870199+00
187	nonlinear_equations	12	2024-08-28 00:28:43.870957+00	2024-08-28 00:28:43.870957+00
188	rational_expressions	12	2024-08-28 00:28:43.871638+00	2024-08-28 00:28:43.871638+00
189	isolating_quantities	12	2024-08-28 00:28:43.872254+00	2024-08-28 00:28:43.872254+00
190	linear_systems	12	2024-08-28 00:28:43.872864+00	2024-08-28 00:28:43.872864+00
191	ratios_rates	12	2024-08-28 00:28:43.873417+00	2024-08-28 00:28:43.873417+00
192	units	12	2024-08-28 00:28:43.875606+00	2024-08-28 00:28:43.875606+00
193	percentages	12	2024-08-28 00:28:43.876171+00	2024-08-28 00:28:43.876171+00
194	linear_and_exponential	12	2024-08-28 00:28:43.876706+00	2024-08-28 00:28:43.876706+00
195	data_inferences	12	2024-08-28 00:28:43.877359+00	2024-08-28 00:28:43.877359+00
196	volume_word_problems	12	2024-08-28 00:28:43.877878+00	2024-08-28 00:28:43.877878+00
197	complex_numbers	12	2024-08-28 00:28:43.878453+00	2024-08-28 00:28:43.878453+00
198	circle_equations	12	2024-08-28 00:28:43.879107+00	2024-08-28 00:28:43.879107+00
199	table_data	12	2024-08-28 00:28:43.879763+00	2024-08-28 00:28:43.879763+00
200	scatterplots	12	2024-08-28 00:28:43.880291+00	2024-08-28 00:28:43.880291+00
201	graphs	12	2024-08-28 00:28:43.880846+00	2024-08-28 00:28:43.880846+00
202	shape_of_distributions	12	2024-08-28 00:28:43.881434+00	2024-08-28 00:28:43.881434+00
203	right_triangle_problems	12	2024-08-28 00:28:43.881983+00	2024-08-28 00:28:43.881983+00
204	congruence_and_similarity	12	2024-08-28 00:28:43.882516+00	2024-08-28 00:28:43.882516+00
205	explict_v_implicit	13	2024-08-28 00:28:43.883177+00	2024-08-28 00:28:43.883177+00
206	point_of_view	13	2024-08-28 00:28:43.883776+00	2024-08-28 00:28:43.883776+00
207	analyzing_relationships	13	2024-08-28 00:28:43.884363+00	2024-08-28 00:28:43.884363+00
208	citing_evidence	13	2024-08-28 00:28:43.885033+00	2024-08-28 00:28:43.885033+00
209	summarizing	13	2024-08-28 00:28:43.885801+00	2024-08-28 00:28:43.885801+00
210	analogical_reasoning	13	2024-08-28 00:28:43.886416+00	2024-08-28 00:28:43.886416+00
211	structure_passage	13	2024-08-28 00:28:43.886987+00	2024-08-28 00:28:43.886987+00
212	word_choice	13	2024-08-28 00:28:43.887555+00	2024-08-28 00:28:43.887555+00
213	graphs_and_data	13	2024-08-28 00:28:43.888128+00	2024-08-28 00:28:43.888128+00
214	purpose_of_text	13	2024-08-28 00:28:43.888668+00	2024-08-28 00:28:43.888668+00
215	analyzing_arguments	13	2024-08-28 00:28:43.889223+00	2024-08-28 00:28:43.889223+00
216	connecting_texts	13	2024-08-28 00:28:43.889826+00	2024-08-28 00:28:43.889826+00
217	history_passages	13	2024-08-28 00:28:43.890313+00	2024-08-28 00:28:43.890313+00
218	strategies	13	2024-08-28 00:28:43.890858+00	2024-08-28 00:28:43.890858+00
219	types_of_essays	15	2024-08-28 00:28:43.891376+00	2024-08-28 00:28:43.891376+00
220	essay_structure	15	2024-08-28 00:28:43.891922+00	2024-08-28 00:28:43.891922+00
221	point_of_view	15	2024-08-28 00:28:43.892436+00	2024-08-28 00:28:43.892436+00
222	persuasive_techniques	15	2024-08-28 00:28:43.892893+00	2024-08-28 00:28:43.892893+00
223	citations	15	2024-08-28 00:28:43.893482+00	2024-08-28 00:28:43.893482+00
224	independent_and_dependent_clauses	15	2024-08-28 00:28:43.89396+00	2024-08-28 00:28:43.89396+00
225	punctuation	15	2024-08-28 00:28:43.894436+00	2024-08-28 00:28:43.894436+00
226	verb_tense	15	2024-08-28 00:28:43.895053+00	2024-08-28 00:28:43.895053+00
227	subject_verb_agreement	15	2024-08-28 00:28:43.895615+00	2024-08-28 00:28:43.895615+00
228	specificity_and_coherence	15	2024-08-28 00:28:43.89615+00	2024-08-28 00:28:43.89615+00
229	plagiarism	15	2024-08-28 00:28:43.896694+00	2024-08-28 00:28:43.896694+00
230	nonvarying_sentence_length	15	2024-08-28 00:28:43.897237+00	2024-08-28 00:28:43.897237+00
231	wordiness	15	2024-08-28 00:28:43.89776+00	2024-08-28 00:28:43.89776+00
232	grammatical_errors	15	2024-08-28 00:28:43.898262+00	2024-08-28 00:28:43.898262+00
233	common_requests	15	2024-08-28 00:28:43.898773+00	2024-08-28 00:28:43.898773+00
234	inference	13	2024-08-28 00:28:43.899285+00	2024-08-28 00:28:43.899285+00
235	integumentary	24	2024-08-28 00:28:43.899864+00	2024-08-28 00:28:43.899864+00
236	little_detail	13	2024-08-28 00:28:43.900404+00	2024-08-28 00:28:43.900404+00
237	lymphatic	24	2024-08-28 00:28:43.90104+00	2024-08-28 00:28:43.90104+00
238	muscular	24	2024-08-28 00:28:43.901546+00	2024-08-28 00:28:43.901546+00
239	nervous	24	2024-08-28 00:28:43.902023+00	2024-08-28 00:28:43.902023+00
240	probingqs	23	2024-08-28 00:28:43.902545+00	2024-08-28 00:28:43.902545+00
241	questions	23	2024-08-28 00:28:43.90305+00	2024-08-28 00:28:43.90305+00
242	reproductive	24	2024-08-28 00:28:43.903569+00	2024-08-28 00:28:43.903569+00
243	respiratory	24	2024-08-28 00:28:43.904167+00	2024-08-28 00:28:43.904167+00
244	sense_organs	24	2024-08-28 00:28:43.904675+00	2024-08-28 00:28:43.904675+00
245	skeletal	24	2024-08-28 00:28:43.90521+00	2024-08-28 00:28:43.90521+00
246	texttype	23	2024-08-28 00:28:43.905726+00	2024-08-28 00:28:43.905726+00
247	tissues	24	2024-08-28 00:28:43.906324+00	2024-08-28 00:28:43.906324+00
248	urinary	24	2024-08-28 00:28:43.906951+00	2024-08-28 00:28:43.906951+00
249	vocab_in_context	13	2024-08-28 00:28:43.907478+00	2024-08-28 00:28:43.907478+00
250	vocabulary	23	2024-08-28 00:28:43.907988+00	2024-08-28 00:28:43.907988+00
251	activatebk	23	2024-08-28 00:28:43.908495+00	2024-08-28 00:28:43.908495+00
252	author_technique	13	2024-08-28 00:28:43.909027+00	2024-08-28 00:28:43.909027+00
253	backgroundknowledge	23	2024-08-28 00:28:43.909552+00	2024-08-28 00:28:43.909552+00
254	big_picture	13	2024-08-28 00:28:43.910109+00	2024-08-28 00:28:43.910109+00
255	cells	24	2024-08-28 00:28:43.910608+00	2024-08-28 00:28:43.910608+00
256	circulatory_system	24	2024-08-28 00:28:43.91113+00	2024-08-28 00:28:43.91113+00
257	comprehensionsupport	23	2024-08-28 00:28:43.911685+00	2024-08-28 00:28:43.911685+00
258	context	23	2024-08-28 00:28:43.912238+00	2024-08-28 00:28:43.912238+00
259	corrections	23	2024-08-28 00:28:43.912774+00	2024-08-28 00:28:43.912774+00
260	digestive	24	2024-08-28 00:28:43.913311+00	2024-08-28 00:28:43.913311+00
261	editing	23	2024-08-28 00:28:43.913827+00	2024-08-28 00:28:43.913827+00
262	endocrine	24	2024-08-28 00:28:43.91435+00	2024-08-28 00:28:43.91435+00
263	evidence_support	13	2024-08-28 00:28:43.915307+00	2024-08-28 00:28:43.915307+00
264	function	13	2024-08-28 00:28:43.915837+00	2024-08-28 00:28:43.915837+00
265	strategies	12	2024-08-28 00:28:43.916407+00	2024-08-28 00:28:43.916407+00
266	unit circle	18	2024-08-28 00:28:43.916966+00	2024-08-28 00:28:43.916966+00
267	dynamics 1	6	2024-08-28 00:28:43.917585+00	2024-08-28 00:28:43.917585+00
268	energy 1	6	2024-08-28 00:28:43.918153+00	2024-08-28 00:28:43.918153+00
269	dynamics 2	6	2024-08-28 00:28:43.918692+00	2024-08-28 00:28:43.918692+00
270	energy 2	6	2024-08-28 00:28:43.919229+00	2024-08-28 00:28:43.919229+00
271	pythagorean theorem	18	2024-08-28 00:28:43.919733+00	2024-08-28 00:28:43.919733+00
272	degrees and radians	18	2024-08-28 00:28:43.92026+00	2024-08-28 00:28:43.92026+00
273	graphing trig functions	18	2024-08-28 00:28:43.920781+00	2024-08-28 00:28:43.920781+00
274	inverse trig functions	18	2024-08-28 00:28:43.921258+00	2024-08-28 00:28:43.921258+00
275	trigonometric identities	18	2024-08-28 00:28:43.921779+00	2024-08-28 00:28:43.921779+00
276	complex numbers	19	2024-08-28 00:28:43.922294+00	2024-08-28 00:28:43.922294+00
277	conic sections	19	2024-08-28 00:28:43.922894+00	2024-08-28 00:28:43.922894+00
278	graphing exponential functions	19	2024-08-28 00:28:43.923372+00	2024-08-28 00:28:43.923372+00
279	graphing polynomials	19	2024-08-28 00:28:43.923882+00	2024-08-28 00:28:43.923882+00
280	graphing rational functions	19	2024-08-28 00:28:43.924384+00	2024-08-28 00:28:43.924384+00
281	logarithms	19	2024-08-28 00:28:43.924884+00	2024-08-28 00:28:43.924884+00
282	inverse functions	19	2024-08-28 00:28:43.925381+00	2024-08-28 00:28:43.925381+00
283	polynomial division	19	2024-08-28 00:28:43.925935+00	2024-08-28 00:28:43.925935+00
284	rational expressions	19	2024-08-28 00:28:43.926441+00	2024-08-28 00:28:43.926441+00
285	sequences series	19	2024-08-28 00:28:43.927014+00	2024-08-28 00:28:43.927014+00
286	exponential logarithmic equations	19	2024-08-28 00:28:43.927554+00	2024-08-28 00:28:43.927554+00
287	other equations	19	2024-08-28 00:28:43.928075+00	2024-08-28 00:28:43.928075+00
288	quadratic and absolute	19	2024-08-28 00:28:43.928628+00	2024-08-28 00:28:43.928628+00
289	solving quadratic equations	19	2024-08-28 00:28:43.929392+00	2024-08-28 00:28:43.929392+00
290	transformations functions	19	2024-08-28 00:28:43.930119+00	2024-08-28 00:28:43.930119+00
291	vectors	19	2024-08-28 00:28:43.930816+00	2024-08-28 00:28:43.930816+00
292	trig functions	18	2024-08-28 00:28:43.931652+00	2024-08-28 00:28:43.931652+00
293	random variables and distributions	2	2024-08-28 00:28:43.932284+00	2024-08-28 00:28:43.932284+00
294	kinematics 2	6	2024-08-28 00:28:43.932975+00	2024-08-28 00:28:43.932975+00
295	DC Circuits	6	2024-08-28 00:28:43.933571+00	2024-08-28 00:28:43.933571+00
296	rotational motion	6	2024-08-28 00:28:43.934102+00	2024-08-28 00:28:43.934102+00
297	polynomials	12	2024-08-28 00:28:43.934653+00	2024-08-28 00:28:43.934653+00
298	functions	12	2024-08-28 00:28:43.935195+00	2024-08-28 00:28:43.935195+00
299	angles	12	2024-08-28 00:28:43.935763+00	2024-08-28 00:28:43.935763+00
300	true cost	25	2024-08-28 00:28:43.936292+00	2024-08-28 00:28:43.936292+00
301	needblind	25	2024-08-28 00:28:43.936884+00	2024-08-28 00:28:43.936884+00
302	FAFSA	25	2024-08-28 00:28:43.937582+00	2024-08-28 00:28:43.937582+00
303	source	25	2024-08-28 00:28:43.938153+00	2024-08-28 00:28:43.938153+00
304	CSS	25	2024-08-28 00:28:43.938679+00	2024-08-28 00:28:43.938679+00
305	scholarships	25	2024-08-28 00:28:43.939168+00	2024-08-28 00:28:43.939168+00
306	100	25	2024-08-28 00:28:43.939787+00	2024-08-28 00:28:43.939787+00
307	cost	25	2024-08-28 00:28:43.940268+00	2024-08-28 00:28:43.940268+00
308	residency	25	2024-08-28 00:28:43.940792+00	2024-08-28 00:28:43.940792+00
309	state aid	25	2024-08-28 00:28:43.941312+00	2024-08-28 00:28:43.941312+00
310	direct	25	2024-08-28 00:28:43.941828+00	2024-08-28 00:28:43.941828+00
311	timeline	25	2024-08-28 00:28:43.942331+00	2024-08-28 00:28:43.942331+00
312	FAFSA advanced	25	2024-08-28 00:28:43.942897+00	2024-08-28 00:28:43.942897+00
313	type	25	2024-08-28 00:28:43.943469+00	2024-08-28 00:28:43.943469+00
314	special	25	2024-08-28 00:28:43.944006+00	2024-08-28 00:28:43.944006+00
315	free tuition	25	2024-08-28 00:28:43.944506+00	2024-08-28 00:28:43.944506+00
316	basic	25	2024-08-28 00:28:43.945052+00	2024-08-28 00:28:43.945052+00
317	length	26	2024-08-28 00:28:43.945615+00	2024-08-28 00:28:43.945615+00
318	basic	26	2024-08-28 00:28:43.946172+00	2024-08-28 00:28:43.946172+00
319	unique	26	2024-08-28 00:28:43.946715+00	2024-08-28 00:28:43.946715+00
320	revision	26	2024-08-28 00:28:43.947843+00	2024-08-28 00:28:43.947843+00
321	supplemental basic	26	2024-08-28 00:28:43.948578+00	2024-08-28 00:28:43.948578+00
322	needed	26	2024-08-28 00:28:43.949163+00	2024-08-28 00:28:43.949163+00
323	topic	26	2024-08-28 00:28:43.949703+00	2024-08-28 00:28:43.949703+00
324	safety	26	2024-08-28 00:28:43.950306+00	2024-08-28 00:28:43.950306+00
325	supplemental advanced	26	2024-08-28 00:28:43.950924+00	2024-08-28 00:28:43.950924+00
326	edit	26	2024-08-28 00:28:43.951479+00	2024-08-28 00:28:43.951479+00
327	common app	27	2024-08-28 00:28:43.952038+00	2024-08-28 00:28:43.952038+00
328	programs	27	2024-08-28 00:28:43.95254+00	2024-08-28 00:28:43.95254+00
329	SAT	27	2024-08-28 00:28:43.953161+00	2024-08-28 00:28:43.953161+00
330	ED	27	2024-08-28 00:28:43.953716+00	2024-08-28 00:28:43.953716+00
331	timeline	27	2024-08-28 00:28:43.954297+00	2024-08-28 00:28:43.954297+00
332	components	27	2024-08-28 00:28:43.954906+00	2024-08-28 00:28:43.954906+00
333	email	27	2024-08-28 00:28:43.95545+00	2024-08-28 00:28:43.95545+00
334	transcript	27	2024-08-28 00:28:43.95599+00	2024-08-28 00:28:43.95599+00
335	tests	27	2024-08-28 00:28:43.956539+00	2024-08-28 00:28:43.956539+00
336	test advising	27	2024-08-28 00:28:43.9572+00	2024-08-28 00:28:43.9572+00
337	EC	27	2024-08-28 00:28:43.957722+00	2024-08-28 00:28:43.957722+00
338	other	27	2024-08-28 00:28:43.958309+00	2024-08-28 00:28:43.958309+00
339	letters	27	2024-08-28 00:28:43.958904+00	2024-08-28 00:28:43.958904+00
340	fee	27	2024-08-28 00:28:43.959471+00	2024-08-28 00:28:43.959471+00
341	dhistory	27	2024-08-28 00:28:43.960049+00	2024-08-28 00:28:43.960049+00
342	preference	28	2024-08-28 00:28:43.960724+00	2024-08-28 00:28:43.960724+00
343	basic	28	2024-08-28 00:28:43.961263+00	2024-08-28 00:28:43.961263+00
344	public	28	2024-08-28 00:28:43.961866+00	2024-08-28 00:28:43.961866+00
345	cost	28	2024-08-28 00:28:43.96243+00	2024-08-28 00:28:43.96243+00
346	majors	28	2024-08-28 00:28:43.96303+00	2024-08-28 00:28:43.96303+00
347	community college	28	2024-08-28 00:28:43.963607+00	2024-08-28 00:28:43.963607+00
348	financial	28	2024-08-28 00:28:43.964185+00	2024-08-28 00:28:43.964185+00
349	reach	28	2024-08-28 00:28:43.964741+00	2024-08-28 00:28:43.964741+00
350	balance	28	2024-08-28 00:28:43.965467+00	2024-08-28 00:28:43.965467+00
351	research	28	2024-08-28 00:28:43.96602+00	2024-08-28 00:28:43.96602+00
352	advising	28	2024-08-28 00:28:43.966537+00	2024-08-28 00:28:43.966537+00
353	type	28	2024-08-28 00:28:43.967096+00	2024-08-28 00:28:43.967096+00
354	grades	29	2024-08-28 00:28:43.967626+00	2024-08-28 00:28:43.967626+00
355	ninth	29	2024-08-28 00:28:43.968338+00	2024-08-28 00:28:43.968338+00
356	eleventh	29	2024-08-28 00:28:43.968913+00	2024-08-28 00:28:43.968913+00
357	national merit 	29	2024-08-28 00:28:43.96952+00	2024-08-28 00:28:43.96952+00
358	extracurricular	29	2024-08-28 00:28:43.970157+00	2024-08-28 00:28:43.970157+00
359	flyin	29	2024-08-28 00:28:43.970759+00	2024-08-28 00:28:43.970759+00
360	courses	29	2024-08-28 00:28:43.971348+00	2024-08-28 00:28:43.971348+00
361	major	29	2024-08-28 00:28:43.971903+00	2024-08-28 00:28:43.971903+00
362	lor	29	2024-08-28 00:28:43.972461+00	2024-08-28 00:28:43.972461+00
363	timeline	29	2024-08-28 00:28:43.972973+00	2024-08-28 00:28:43.972973+00
364	basic	29	2024-08-28 00:28:43.973501+00	2024-08-28 00:28:43.973501+00
365	type	29	2024-08-28 00:28:43.974168+00	2024-08-28 00:28:43.974168+00
366	type of essays	30	2024-08-28 00:28:43.974656+00	2024-08-28 00:28:43.974656+00
367	role	30	2024-08-28 00:28:43.975146+00	2024-08-28 00:28:43.975146+00
368	stages of writing 	30	2024-08-28 00:28:43.975652+00	2024-08-28 00:28:43.975652+00
369	starting a session	30	2024-08-28 00:28:43.976145+00	2024-08-28 00:28:43.976145+00
370	set expectations 	30	2024-08-28 00:28:43.976618+00	2024-08-28 00:28:43.976618+00
371	planning steps	30	2024-08-28 00:28:43.977088+00	2024-08-28 00:28:43.977088+00
372	3 key ideas 	30	2024-08-28 00:28:43.977619+00	2024-08-28 00:28:43.977619+00
373	gather information	30	2024-08-28 00:28:43.978158+00	2024-08-28 00:28:43.978158+00
374	thesis	30	2024-08-28 00:28:43.978678+00	2024-08-28 00:28:43.978678+00
375	outlines	30	2024-08-28 00:28:43.979165+00	2024-08-28 00:28:43.979165+00
376	outlines applied	30	2024-08-28 00:28:43.97966+00	2024-08-28 00:28:43.97966+00
377	drafting	30	2024-08-28 00:28:43.980212+00	2024-08-28 00:28:43.980212+00
378	tricky	30	2024-08-28 00:28:43.980769+00	2024-08-28 00:28:43.980769+00
379	common requests	30	2024-08-28 00:28:43.98129+00	2024-08-28 00:28:43.98129+00
380	essay structure	30	2024-08-28 00:28:43.981959+00	2024-08-28 00:28:43.981959+00
381	types of essays	30	2024-08-28 00:28:43.982441+00	2024-08-28 00:28:43.982441+00
382	types of essays	31	2024-08-28 00:28:43.982982+00	2024-08-28 00:28:43.982982+00
383	basics	31	2024-08-28 00:28:43.983468+00	2024-08-28 00:28:43.983468+00
384	thesis	31	2024-08-28 00:28:43.983991+00	2024-08-28 00:28:43.983991+00
385	details	31	2024-08-28 00:28:43.984515+00	2024-08-28 00:28:43.984515+00
386	structure	31	2024-08-28 00:28:43.985041+00	2024-08-28 00:28:43.985041+00
387	unity	31	2024-08-28 00:28:43.985572+00	2024-08-28 00:28:43.985572+00
388	conclusion	31	2024-08-28 00:28:43.98608+00	2024-08-28 00:28:43.98608+00
389	passage thesis	31	2024-08-28 00:28:43.986608+00	2024-08-28 00:28:43.986608+00
390	role	31	2024-08-28 00:28:43.98708+00	2024-08-28 00:28:43.98708+00
391	stages of writing	31	2024-08-28 00:28:43.987578+00	2024-08-28 00:28:43.987578+00
392	starting a session	31	2024-08-28 00:28:43.988088+00	2024-08-28 00:28:43.988088+00
393	point of view	31	2024-08-28 00:28:43.988631+00	2024-08-28 00:28:43.988631+00
394	citations	31	2024-08-28 00:28:43.989254+00	2024-08-28 00:28:43.989254+00
395	independent and dependent clauses	31	2024-08-28 00:28:43.989796+00	2024-08-28 00:28:43.989796+00
396	punctuation	31	2024-08-28 00:28:43.990324+00	2024-08-28 00:28:43.990324+00
397	subject verb agreement	31	2024-08-28 00:28:43.990825+00	2024-08-28 00:28:43.990825+00
398	specificity and coherence	31	2024-08-28 00:28:43.99139+00	2024-08-28 00:28:43.99139+00
399	plagiarism	31	2024-08-28 00:28:43.99194+00	2024-08-28 00:28:43.99194+00
400	nonvarying sentence length	31	2024-08-28 00:28:43.992442+00	2024-08-28 00:28:43.992442+00
401	wordiness	31	2024-08-28 00:28:43.992937+00	2024-08-28 00:28:43.992937+00
402	grammatical errors	31	2024-08-28 00:28:43.993487+00	2024-08-28 00:28:43.993487+00
403	common requests	31	2024-08-28 00:28:43.994048+00	2024-08-28 00:28:43.994048+00
404	passage details	31	2024-08-28 00:28:43.994577+00	2024-08-28 00:28:43.994577+00
405	passage structure	31	2024-08-28 00:28:43.995199+00	2024-08-28 00:28:43.995199+00
406	passage unity	31	2024-08-28 00:28:43.995799+00	2024-08-28 00:28:43.995799+00
407	passage conclusion	31	2024-08-28 00:28:43.996384+00	2024-08-28 00:28:43.996384+00
408	coachingStrategies	33	2025-08-18 21:59:53.805634+00	2025-08-18 21:59:53.805634+00
409	academicIntegrity	34	2025-08-18 21:59:53.805634+00	2025-08-18 21:59:53.805634+00
410	dei	35	2025-08-18 21:59:53.805634+00	2025-08-18 21:59:53.805634+00
411	communitySafety	36	2025-08-18 21:59:53.805634+00	2025-08-18 21:59:53.805634+00
412	cultural developments	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
413	civilizations in east asia	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
414	islamic golden age	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
415	europe late middle ages	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
416	nomadic and traveling empires	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
417	interregional economic and cultural exchange	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
418	development global economy	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
419	state building	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
420	systems of forced labor	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
421	intellectual changes	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
422	revolutions and independence movements	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
423	industrialization	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
424	reactions to industrialization	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
425	reform	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
426	imperialism	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
427	emancipation	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
428	wwi	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
429	facism	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
430	revolutions	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
431	cold war 	37	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
432	nativeAmericanCulture	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
433	thirteenColonies	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
434	revolutionaryWar	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
435	westwardExpansion	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
436	civilWar	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
437	changingIndustrialization	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
438	worldWarI	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
439	worldWarII	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
440	postWarFifties	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
441	postWarSixties	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
442	civilRightsMovement	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
443	postWarSeventies	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
444	postWarEighties	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
445	postWarNineties	32	2026-07-15 13:51:40.345184+00	2026-07-15 13:51:40.345184+00
\.


--
-- Data for Name: quiz_questions; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.quiz_questions (id, question_text, possible_answers, correct_answer, quiz_subcategory_id, image_source, created_at, updated_at, mongo_id) FROM stdin;
1	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	1	\N	2024-08-28 00:28:43.759683+00	2024-08-28 00:28:43.759683+00	\N
2	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	2	\N	2024-08-28 00:28:43.760488+00	2024-08-28 00:28:43.760488+00	\N
3	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	3	\N	2024-08-28 00:28:43.761116+00	2024-08-28 00:28:43.761116+00	\N
4	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	4	\N	2024-08-28 00:28:43.761786+00	2024-08-28 00:28:43.761786+00	\N
5	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	5	\N	2024-08-28 00:28:43.762465+00	2024-08-28 00:28:43.762465+00	\N
6	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	6	\N	2024-08-28 00:28:43.763058+00	2024-08-28 00:28:43.763058+00	\N
7	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	7	\N	2024-08-28 00:28:43.764181+00	2024-08-28 00:28:43.764181+00	\N
8	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	8	\N	2024-08-28 00:28:43.764796+00	2024-08-28 00:28:43.764796+00	\N
9	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	9	\N	2024-08-28 00:28:43.765438+00	2024-08-28 00:28:43.765438+00	\N
10	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	10	\N	2024-08-28 00:28:43.766073+00	2024-08-28 00:28:43.766073+00	\N
11	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	11	\N	2024-08-28 00:28:43.766694+00	2024-08-28 00:28:43.766694+00	\N
12	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	12	\N	2024-08-28 00:28:43.767379+00	2024-08-28 00:28:43.767379+00	\N
13	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	13	\N	2024-08-28 00:28:43.768008+00	2024-08-28 00:28:43.768008+00	\N
14	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	14	\N	2024-08-28 00:28:43.768645+00	2024-08-28 00:28:43.768645+00	\N
15	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	15	\N	2024-08-28 00:28:43.769313+00	2024-08-28 00:28:43.769313+00	\N
16	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	16	\N	2024-08-28 00:28:43.769956+00	2024-08-28 00:28:43.769956+00	\N
17	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	17	\N	2024-08-28 00:28:43.77057+00	2024-08-28 00:28:43.77057+00	\N
18	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	18	\N	2024-08-28 00:28:43.771299+00	2024-08-28 00:28:43.771299+00	\N
19	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	19	\N	2024-08-28 00:28:43.771974+00	2024-08-28 00:28:43.771974+00	\N
20	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	20	\N	2024-08-28 00:28:43.772638+00	2024-08-28 00:28:43.772638+00	\N
21	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	21	\N	2024-08-28 00:28:43.773513+00	2024-08-28 00:28:43.773513+00	\N
22	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	22	\N	2024-08-28 00:28:43.774094+00	2024-08-28 00:28:43.774094+00	\N
23	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	23	\N	2024-08-28 00:28:43.774667+00	2024-08-28 00:28:43.774667+00	\N
24	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	24	\N	2024-08-28 00:28:43.775523+00	2024-08-28 00:28:43.775523+00	\N
25	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	25	\N	2024-08-28 00:28:43.776301+00	2024-08-28 00:28:43.776301+00	\N
26	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	26	\N	2024-08-28 00:28:43.776944+00	2024-08-28 00:28:43.776944+00	\N
27	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	27	\N	2024-08-28 00:28:43.777553+00	2024-08-28 00:28:43.777553+00	\N
28	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	28	\N	2024-08-28 00:28:43.778263+00	2024-08-28 00:28:43.778263+00	\N
29	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	29	\N	2024-08-28 00:28:43.778895+00	2024-08-28 00:28:43.778895+00	\N
30	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	30	\N	2024-08-28 00:28:43.779534+00	2024-08-28 00:28:43.779534+00	\N
31	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	31	\N	2024-08-28 00:28:43.780173+00	2024-08-28 00:28:43.780173+00	\N
32	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	32	\N	2024-08-28 00:28:43.780894+00	2024-08-28 00:28:43.780894+00	\N
33	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	33	\N	2024-08-28 00:28:43.781555+00	2024-08-28 00:28:43.781555+00	\N
34	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	34	\N	2024-08-28 00:28:43.782198+00	2024-08-28 00:28:43.782198+00	\N
35	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	35	\N	2024-08-28 00:28:43.782847+00	2024-08-28 00:28:43.782847+00	\N
36	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	36	\N	2024-08-28 00:28:43.783575+00	2024-08-28 00:28:43.783575+00	\N
37	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	37	\N	2024-08-28 00:28:43.784266+00	2024-08-28 00:28:43.784266+00	\N
38	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	38	\N	2024-08-28 00:28:43.784901+00	2024-08-28 00:28:43.784901+00	\N
39	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	39	\N	2024-08-28 00:28:43.785508+00	2024-08-28 00:28:43.785508+00	\N
40	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	40	\N	2024-08-28 00:28:43.786113+00	2024-08-28 00:28:43.786113+00	\N
41	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	41	\N	2024-08-28 00:28:43.78684+00	2024-08-28 00:28:43.78684+00	\N
42	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	42	\N	2024-08-28 00:28:43.787557+00	2024-08-28 00:28:43.787557+00	\N
43	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	43	\N	2024-08-28 00:28:43.788209+00	2024-08-28 00:28:43.788209+00	\N
44	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	44	\N	2024-08-28 00:28:43.788823+00	2024-08-28 00:28:43.788823+00	\N
45	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	45	\N	2024-08-28 00:28:43.789428+00	2024-08-28 00:28:43.789428+00	\N
46	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	46	\N	2024-08-28 00:28:43.790068+00	2024-08-28 00:28:43.790068+00	\N
47	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	47	\N	2024-08-28 00:28:43.790719+00	2024-08-28 00:28:43.790719+00	\N
48	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	48	\N	2024-08-28 00:28:43.79141+00	2024-08-28 00:28:43.79141+00	\N
49	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	49	\N	2024-08-28 00:28:43.792063+00	2024-08-28 00:28:43.792063+00	\N
50	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	50	\N	2024-08-28 00:28:43.792851+00	2024-08-28 00:28:43.792851+00	\N
51	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	51	\N	2024-08-28 00:28:43.793531+00	2024-08-28 00:28:43.793531+00	\N
52	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	52	\N	2024-08-28 00:28:43.794145+00	2024-08-28 00:28:43.794145+00	\N
53	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	53	\N	2024-08-28 00:28:43.794774+00	2024-08-28 00:28:43.794774+00	\N
54	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	54	\N	2024-08-28 00:28:43.79541+00	2024-08-28 00:28:43.79541+00	\N
55	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	55	\N	2024-08-28 00:28:43.796089+00	2024-08-28 00:28:43.796089+00	\N
56	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	56	\N	2024-08-28 00:28:43.79672+00	2024-08-28 00:28:43.79672+00	\N
57	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	57	\N	2024-08-28 00:28:43.797356+00	2024-08-28 00:28:43.797356+00	\N
58	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	58	\N	2024-08-28 00:28:43.798047+00	2024-08-28 00:28:43.798047+00	\N
59	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	59	\N	2024-08-28 00:28:43.798649+00	2024-08-28 00:28:43.798649+00	\N
60	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	60	\N	2024-08-28 00:28:43.799324+00	2024-08-28 00:28:43.799324+00	\N
61	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	61	\N	2024-08-28 00:28:43.799903+00	2024-08-28 00:28:43.799903+00	\N
62	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	62	\N	2024-08-28 00:28:43.800468+00	2024-08-28 00:28:43.800468+00	\N
63	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	63	\N	2024-08-28 00:28:43.801089+00	2024-08-28 00:28:43.801089+00	\N
64	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	64	\N	2024-08-28 00:28:43.801727+00	2024-08-28 00:28:43.801727+00	\N
65	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	65	\N	2024-08-28 00:28:43.802431+00	2024-08-28 00:28:43.802431+00	\N
66	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	66	\N	2024-08-28 00:28:43.803039+00	2024-08-28 00:28:43.803039+00	\N
67	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	67	\N	2024-08-28 00:28:43.803759+00	2024-08-28 00:28:43.803759+00	\N
68	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	68	\N	2024-08-28 00:28:43.804391+00	2024-08-28 00:28:43.804391+00	\N
69	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	69	\N	2024-08-28 00:28:43.804993+00	2024-08-28 00:28:43.804993+00	\N
70	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	70	\N	2024-08-28 00:28:43.805559+00	2024-08-28 00:28:43.805559+00	\N
71	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	71	\N	2024-08-28 00:28:43.806127+00	2024-08-28 00:28:43.806127+00	\N
72	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	72	\N	2024-08-28 00:28:43.806659+00	2024-08-28 00:28:43.806659+00	\N
73	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	73	\N	2024-08-28 00:28:43.807203+00	2024-08-28 00:28:43.807203+00	\N
74	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	74	\N	2024-08-28 00:28:43.807796+00	2024-08-28 00:28:43.807796+00	\N
75	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	75	\N	2024-08-28 00:28:43.80835+00	2024-08-28 00:28:43.80835+00	\N
76	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	76	\N	2024-08-28 00:28:43.808889+00	2024-08-28 00:28:43.808889+00	\N
77	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	77	\N	2024-08-28 00:28:43.809408+00	2024-08-28 00:28:43.809408+00	\N
78	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	78	\N	2024-08-28 00:28:43.809958+00	2024-08-28 00:28:43.809958+00	\N
79	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	79	\N	2024-08-28 00:28:43.810626+00	2024-08-28 00:28:43.810626+00	\N
80	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	80	\N	2024-08-28 00:28:43.811134+00	2024-08-28 00:28:43.811134+00	\N
81	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	81	\N	2024-08-28 00:28:43.811664+00	2024-08-28 00:28:43.811664+00	\N
82	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	82	\N	2024-08-28 00:28:43.812203+00	2024-08-28 00:28:43.812203+00	\N
83	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	83	\N	2024-08-28 00:28:43.812719+00	2024-08-28 00:28:43.812719+00	\N
84	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	84	\N	2024-08-28 00:28:43.813268+00	2024-08-28 00:28:43.813268+00	\N
85	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	85	\N	2024-08-28 00:28:43.813796+00	2024-08-28 00:28:43.813796+00	\N
86	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	86	\N	2024-08-28 00:28:43.814325+00	2024-08-28 00:28:43.814325+00	\N
87	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	87	\N	2024-08-28 00:28:43.814853+00	2024-08-28 00:28:43.814853+00	\N
88	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	88	\N	2024-08-28 00:28:43.815385+00	2024-08-28 00:28:43.815385+00	\N
89	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	89	\N	2024-08-28 00:28:43.815942+00	2024-08-28 00:28:43.815942+00	\N
90	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	90	\N	2024-08-28 00:28:43.816501+00	2024-08-28 00:28:43.816501+00	\N
91	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	91	\N	2024-08-28 00:28:43.817051+00	2024-08-28 00:28:43.817051+00	\N
92	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	92	\N	2024-08-28 00:28:43.81761+00	2024-08-28 00:28:43.81761+00	\N
93	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	93	\N	2024-08-28 00:28:43.818244+00	2024-08-28 00:28:43.818244+00	\N
94	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	94	\N	2024-08-28 00:28:43.818772+00	2024-08-28 00:28:43.818772+00	\N
95	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	95	\N	2024-08-28 00:28:43.819304+00	2024-08-28 00:28:43.819304+00	\N
96	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	96	\N	2024-08-28 00:28:43.819825+00	2024-08-28 00:28:43.819825+00	\N
97	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	97	\N	2024-08-28 00:28:43.82036+00	2024-08-28 00:28:43.82036+00	\N
98	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	98	\N	2024-08-28 00:28:43.820888+00	2024-08-28 00:28:43.820888+00	\N
99	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	99	\N	2024-08-28 00:28:43.821396+00	2024-08-28 00:28:43.821396+00	\N
100	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	100	\N	2024-08-28 00:28:43.821942+00	2024-08-28 00:28:43.821942+00	\N
101	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	101	\N	2024-08-28 00:28:43.822496+00	2024-08-28 00:28:43.822496+00	\N
102	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	102	\N	2024-08-28 00:28:43.823051+00	2024-08-28 00:28:43.823051+00	\N
103	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	103	\N	2024-08-28 00:28:43.823624+00	2024-08-28 00:28:43.823624+00	\N
104	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	104	\N	2024-08-28 00:28:43.824189+00	2024-08-28 00:28:43.824189+00	\N
105	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	105	\N	2024-08-28 00:28:43.824728+00	2024-08-28 00:28:43.824728+00	\N
106	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	106	\N	2024-08-28 00:28:43.825314+00	2024-08-28 00:28:43.825314+00	\N
107	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	107	\N	2024-08-28 00:28:43.825915+00	2024-08-28 00:28:43.825915+00	\N
108	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	108	\N	2024-08-28 00:28:43.826561+00	2024-08-28 00:28:43.826561+00	\N
109	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	109	\N	2024-08-28 00:28:43.827088+00	2024-08-28 00:28:43.827088+00	\N
110	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	110	\N	2024-08-28 00:28:43.827605+00	2024-08-28 00:28:43.827605+00	\N
111	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	111	\N	2024-08-28 00:28:43.828252+00	2024-08-28 00:28:43.828252+00	\N
112	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	112	\N	2024-08-28 00:28:43.828956+00	2024-08-28 00:28:43.828956+00	\N
113	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	113	\N	2024-08-28 00:28:43.829512+00	2024-08-28 00:28:43.829512+00	\N
114	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	114	\N	2024-08-28 00:28:43.830084+00	2024-08-28 00:28:43.830084+00	\N
115	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	115	\N	2024-08-28 00:28:43.830665+00	2024-08-28 00:28:43.830665+00	\N
116	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	116	\N	2024-08-28 00:28:43.83125+00	2024-08-28 00:28:43.83125+00	\N
117	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	117	\N	2024-08-28 00:28:43.831872+00	2024-08-28 00:28:43.831872+00	\N
118	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	118	\N	2024-08-28 00:28:43.832503+00	2024-08-28 00:28:43.832503+00	\N
119	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	119	\N	2024-08-28 00:28:43.833141+00	2024-08-28 00:28:43.833141+00	\N
120	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	120	\N	2024-08-28 00:28:43.833704+00	2024-08-28 00:28:43.833704+00	\N
121	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	121	\N	2024-08-28 00:28:43.834301+00	2024-08-28 00:28:43.834301+00	\N
122	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	122	\N	2024-08-28 00:28:43.834918+00	2024-08-28 00:28:43.834918+00	\N
123	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	123	\N	2024-08-28 00:28:43.835733+00	2024-08-28 00:28:43.835733+00	\N
124	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	124	\N	2024-08-28 00:28:43.836331+00	2024-08-28 00:28:43.836331+00	\N
125	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	125	\N	2024-08-28 00:28:43.836927+00	2024-08-28 00:28:43.836927+00	\N
126	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	126	\N	2024-08-28 00:28:43.837596+00	2024-08-28 00:28:43.837596+00	\N
127	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	127	\N	2024-08-28 00:28:43.838322+00	2024-08-28 00:28:43.838322+00	\N
128	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	128	\N	2024-08-28 00:28:43.838934+00	2024-08-28 00:28:43.838934+00	\N
129	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	129	\N	2024-08-28 00:28:43.839462+00	2024-08-28 00:28:43.839462+00	\N
130	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	130	\N	2024-08-28 00:28:43.840071+00	2024-08-28 00:28:43.840071+00	\N
131	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	131	\N	2024-08-28 00:28:43.840667+00	2024-08-28 00:28:43.840667+00	\N
132	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	132	\N	2024-08-28 00:28:43.841193+00	2024-08-28 00:28:43.841193+00	\N
133	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	133	\N	2024-08-28 00:28:43.841709+00	2024-08-28 00:28:43.841709+00	\N
134	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	134	\N	2024-08-28 00:28:43.842272+00	2024-08-28 00:28:43.842272+00	\N
135	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	135	\N	2024-08-28 00:28:43.842775+00	2024-08-28 00:28:43.842775+00	\N
136	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	136	\N	2024-08-28 00:28:43.843301+00	2024-08-28 00:28:43.843301+00	\N
137	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	137	\N	2024-08-28 00:28:43.843943+00	2024-08-28 00:28:43.843943+00	\N
138	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	138	\N	2024-08-28 00:28:43.844457+00	2024-08-28 00:28:43.844457+00	\N
139	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	139	\N	2024-08-28 00:28:43.845044+00	2024-08-28 00:28:43.845044+00	\N
140	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	140	\N	2024-08-28 00:28:43.845576+00	2024-08-28 00:28:43.845576+00	\N
141	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	141	\N	2024-08-28 00:28:43.84612+00	2024-08-28 00:28:43.84612+00	\N
142	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	142	\N	2024-08-28 00:28:43.846664+00	2024-08-28 00:28:43.846664+00	\N
143	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	143	\N	2024-08-28 00:28:43.847264+00	2024-08-28 00:28:43.847264+00	\N
144	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	144	\N	2024-08-28 00:28:43.847865+00	2024-08-28 00:28:43.847865+00	\N
145	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	145	\N	2024-08-28 00:28:43.848446+00	2024-08-28 00:28:43.848446+00	\N
146	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	146	\N	2024-08-28 00:28:43.848994+00	2024-08-28 00:28:43.848994+00	\N
147	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	147	\N	2024-08-28 00:28:43.849519+00	2024-08-28 00:28:43.849519+00	\N
148	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	148	\N	2024-08-28 00:28:43.850049+00	2024-08-28 00:28:43.850049+00	\N
149	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	149	\N	2024-08-28 00:28:43.850565+00	2024-08-28 00:28:43.850565+00	\N
150	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	150	\N	2024-08-28 00:28:43.85107+00	2024-08-28 00:28:43.85107+00	\N
151	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	151	\N	2024-08-28 00:28:43.851676+00	2024-08-28 00:28:43.851676+00	\N
152	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	152	\N	2024-08-28 00:28:43.852155+00	2024-08-28 00:28:43.852155+00	\N
153	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	153	\N	2024-08-28 00:28:43.852599+00	2024-08-28 00:28:43.852599+00	\N
154	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	154	\N	2024-08-28 00:28:43.8531+00	2024-08-28 00:28:43.8531+00	\N
155	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	155	\N	2024-08-28 00:28:43.853623+00	2024-08-28 00:28:43.853623+00	\N
156	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	156	\N	2024-08-28 00:28:43.854138+00	2024-08-28 00:28:43.854138+00	\N
157	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	157	\N	2024-08-28 00:28:43.854635+00	2024-08-28 00:28:43.854635+00	\N
158	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	158	\N	2024-08-28 00:28:43.855144+00	2024-08-28 00:28:43.855144+00	\N
159	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	159	\N	2024-08-28 00:28:43.855673+00	2024-08-28 00:28:43.855673+00	\N
160	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	160	\N	2024-08-28 00:28:43.856213+00	2024-08-28 00:28:43.856213+00	\N
161	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	161	\N	2024-08-28 00:28:43.856715+00	2024-08-28 00:28:43.856715+00	\N
162	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	162	\N	2024-08-28 00:28:43.857241+00	2024-08-28 00:28:43.857241+00	\N
163	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	163	\N	2024-08-28 00:28:43.857756+00	2024-08-28 00:28:43.857756+00	\N
164	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	164	\N	2024-08-28 00:28:43.858281+00	2024-08-28 00:28:43.858281+00	\N
165	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	165	\N	2024-08-28 00:28:43.858818+00	2024-08-28 00:28:43.858818+00	\N
166	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	166	\N	2024-08-28 00:28:43.859566+00	2024-08-28 00:28:43.859566+00	\N
167	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	167	\N	2024-08-28 00:28:43.860115+00	2024-08-28 00:28:43.860115+00	\N
168	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	168	\N	2024-08-28 00:28:43.860722+00	2024-08-28 00:28:43.860722+00	\N
169	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	169	\N	2024-08-28 00:28:43.861273+00	2024-08-28 00:28:43.861273+00	\N
170	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	170	\N	2024-08-28 00:28:43.861814+00	2024-08-28 00:28:43.861814+00	\N
171	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	171	\N	2024-08-28 00:28:43.862363+00	2024-08-28 00:28:43.862363+00	\N
172	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	172	\N	2024-08-28 00:28:43.862892+00	2024-08-28 00:28:43.862892+00	\N
173	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	173	\N	2024-08-28 00:28:43.863408+00	2024-08-28 00:28:43.863408+00	\N
174	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	174	\N	2024-08-28 00:28:43.863916+00	2024-08-28 00:28:43.863916+00	\N
175	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	175	\N	2024-08-28 00:28:43.86442+00	2024-08-28 00:28:43.86442+00	\N
176	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	176	\N	2024-08-28 00:28:43.864915+00	2024-08-28 00:28:43.864915+00	\N
177	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	177	\N	2024-08-28 00:28:43.86542+00	2024-08-28 00:28:43.86542+00	\N
178	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	178	\N	2024-08-28 00:28:43.865953+00	2024-08-28 00:28:43.865953+00	\N
179	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	179	\N	2024-08-28 00:28:43.866466+00	2024-08-28 00:28:43.866466+00	\N
180	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	180	\N	2024-08-28 00:28:43.867071+00	2024-08-28 00:28:43.867071+00	\N
181	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	181	\N	2024-08-28 00:28:43.867541+00	2024-08-28 00:28:43.867541+00	\N
182	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	182	\N	2024-08-28 00:28:43.868066+00	2024-08-28 00:28:43.868066+00	\N
183	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	183	\N	2024-08-28 00:28:43.868597+00	2024-08-28 00:28:43.868597+00	\N
184	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	184	\N	2024-08-28 00:28:43.869133+00	2024-08-28 00:28:43.869133+00	\N
185	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	185	\N	2024-08-28 00:28:43.869867+00	2024-08-28 00:28:43.869867+00	\N
186	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	186	\N	2024-08-28 00:28:43.870558+00	2024-08-28 00:28:43.870558+00	\N
187	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	187	\N	2024-08-28 00:28:43.871271+00	2024-08-28 00:28:43.871271+00	\N
188	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	188	\N	2024-08-28 00:28:43.871992+00	2024-08-28 00:28:43.871992+00	\N
189	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	189	\N	2024-08-28 00:28:43.872555+00	2024-08-28 00:28:43.872555+00	\N
190	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	190	\N	2024-08-28 00:28:43.873142+00	2024-08-28 00:28:43.873142+00	\N
191	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	191	\N	2024-08-28 00:28:43.875284+00	2024-08-28 00:28:43.875284+00	\N
192	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	192	\N	2024-08-28 00:28:43.875878+00	2024-08-28 00:28:43.875878+00	\N
193	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	193	\N	2024-08-28 00:28:43.876432+00	2024-08-28 00:28:43.876432+00	\N
194	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	194	\N	2024-08-28 00:28:43.877092+00	2024-08-28 00:28:43.877092+00	\N
195	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	195	\N	2024-08-28 00:28:43.877616+00	2024-08-28 00:28:43.877616+00	\N
196	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	196	\N	2024-08-28 00:28:43.878169+00	2024-08-28 00:28:43.878169+00	\N
197	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	197	\N	2024-08-28 00:28:43.878771+00	2024-08-28 00:28:43.878771+00	\N
198	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	198	\N	2024-08-28 00:28:43.879463+00	2024-08-28 00:28:43.879463+00	\N
199	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	199	\N	2024-08-28 00:28:43.880018+00	2024-08-28 00:28:43.880018+00	\N
200	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	200	\N	2024-08-28 00:28:43.880553+00	2024-08-28 00:28:43.880553+00	\N
201	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	201	\N	2024-08-28 00:28:43.881148+00	2024-08-28 00:28:43.881148+00	\N
202	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	202	\N	2024-08-28 00:28:43.881707+00	2024-08-28 00:28:43.881707+00	\N
203	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	203	\N	2024-08-28 00:28:43.882251+00	2024-08-28 00:28:43.882251+00	\N
204	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	204	\N	2024-08-28 00:28:43.882853+00	2024-08-28 00:28:43.882853+00	\N
205	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	205	\N	2024-08-28 00:28:43.883499+00	2024-08-28 00:28:43.883499+00	\N
206	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	206	\N	2024-08-28 00:28:43.884104+00	2024-08-28 00:28:43.884104+00	\N
207	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	207	\N	2024-08-28 00:28:43.884633+00	2024-08-28 00:28:43.884633+00	\N
208	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	208	\N	2024-08-28 00:28:43.885333+00	2024-08-28 00:28:43.885333+00	\N
209	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	209	\N	2024-08-28 00:28:43.886097+00	2024-08-28 00:28:43.886097+00	\N
210	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	210	\N	2024-08-28 00:28:43.886691+00	2024-08-28 00:28:43.886691+00	\N
211	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	211	\N	2024-08-28 00:28:43.887267+00	2024-08-28 00:28:43.887267+00	\N
212	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	212	\N	2024-08-28 00:28:43.887839+00	2024-08-28 00:28:43.887839+00	\N
213	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	213	\N	2024-08-28 00:28:43.888382+00	2024-08-28 00:28:43.888382+00	\N
214	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	214	\N	2024-08-28 00:28:43.888953+00	2024-08-28 00:28:43.888953+00	\N
215	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	215	\N	2024-08-28 00:28:43.889537+00	2024-08-28 00:28:43.889537+00	\N
216	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	216	\N	2024-08-28 00:28:43.89007+00	2024-08-28 00:28:43.89007+00	\N
217	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	217	\N	2024-08-28 00:28:43.890568+00	2024-08-28 00:28:43.890568+00	\N
218	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	218	\N	2024-08-28 00:28:43.891113+00	2024-08-28 00:28:43.891113+00	\N
219	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	219	\N	2024-08-28 00:28:43.891653+00	2024-08-28 00:28:43.891653+00	\N
220	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	220	\N	2024-08-28 00:28:43.892183+00	2024-08-28 00:28:43.892183+00	\N
221	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	221	\N	2024-08-28 00:28:43.89267+00	2024-08-28 00:28:43.89267+00	\N
222	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	222	\N	2024-08-28 00:28:43.893235+00	2024-08-28 00:28:43.893235+00	\N
223	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	223	\N	2024-08-28 00:28:43.893709+00	2024-08-28 00:28:43.893709+00	\N
224	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	224	\N	2024-08-28 00:28:43.894195+00	2024-08-28 00:28:43.894195+00	\N
225	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	225	\N	2024-08-28 00:28:43.894691+00	2024-08-28 00:28:43.894691+00	\N
226	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	226	\N	2024-08-28 00:28:43.895346+00	2024-08-28 00:28:43.895346+00	\N
227	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	227	\N	2024-08-28 00:28:43.89586+00	2024-08-28 00:28:43.89586+00	\N
228	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	228	\N	2024-08-28 00:28:43.896429+00	2024-08-28 00:28:43.896429+00	\N
229	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	229	\N	2024-08-28 00:28:43.896962+00	2024-08-28 00:28:43.896962+00	\N
230	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	230	\N	2024-08-28 00:28:43.897479+00	2024-08-28 00:28:43.897479+00	\N
231	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	231	\N	2024-08-28 00:28:43.898016+00	2024-08-28 00:28:43.898016+00	\N
232	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	232	\N	2024-08-28 00:28:43.898521+00	2024-08-28 00:28:43.898521+00	\N
233	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	233	\N	2024-08-28 00:28:43.899026+00	2024-08-28 00:28:43.899026+00	\N
234	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	234	\N	2024-08-28 00:28:43.899588+00	2024-08-28 00:28:43.899588+00	\N
235	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	235	\N	2024-08-28 00:28:43.900132+00	2024-08-28 00:28:43.900132+00	\N
236	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	236	\N	2024-08-28 00:28:43.900663+00	2024-08-28 00:28:43.900663+00	\N
237	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	237	\N	2024-08-28 00:28:43.901298+00	2024-08-28 00:28:43.901298+00	\N
238	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	238	\N	2024-08-28 00:28:43.901777+00	2024-08-28 00:28:43.901777+00	\N
239	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	239	\N	2024-08-28 00:28:43.902281+00	2024-08-28 00:28:43.902281+00	\N
240	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	240	\N	2024-08-28 00:28:43.902797+00	2024-08-28 00:28:43.902797+00	\N
241	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	241	\N	2024-08-28 00:28:43.903286+00	2024-08-28 00:28:43.903286+00	\N
242	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	242	\N	2024-08-28 00:28:43.903882+00	2024-08-28 00:28:43.903882+00	\N
243	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	243	\N	2024-08-28 00:28:43.904434+00	2024-08-28 00:28:43.904434+00	\N
244	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	244	\N	2024-08-28 00:28:43.904954+00	2024-08-28 00:28:43.904954+00	\N
245	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	245	\N	2024-08-28 00:28:43.905448+00	2024-08-28 00:28:43.905448+00	\N
246	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	246	\N	2024-08-28 00:28:43.906058+00	2024-08-28 00:28:43.906058+00	\N
247	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	247	\N	2024-08-28 00:28:43.906585+00	2024-08-28 00:28:43.906585+00	\N
248	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	248	\N	2024-08-28 00:28:43.907224+00	2024-08-28 00:28:43.907224+00	\N
249	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	249	\N	2024-08-28 00:28:43.907701+00	2024-08-28 00:28:43.907701+00	\N
250	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	250	\N	2024-08-28 00:28:43.908262+00	2024-08-28 00:28:43.908262+00	\N
251	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	251	\N	2024-08-28 00:28:43.908772+00	2024-08-28 00:28:43.908772+00	\N
252	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	252	\N	2024-08-28 00:28:43.909272+00	2024-08-28 00:28:43.909272+00	\N
253	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	253	\N	2024-08-28 00:28:43.909809+00	2024-08-28 00:28:43.909809+00	\N
254	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	254	\N	2024-08-28 00:28:43.910376+00	2024-08-28 00:28:43.910376+00	\N
255	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	255	\N	2024-08-28 00:28:43.910866+00	2024-08-28 00:28:43.910866+00	\N
256	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	256	\N	2024-08-28 00:28:43.911379+00	2024-08-28 00:28:43.911379+00	\N
257	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	257	\N	2024-08-28 00:28:43.91197+00	2024-08-28 00:28:43.91197+00	\N
258	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	258	\N	2024-08-28 00:28:43.912498+00	2024-08-28 00:28:43.912498+00	\N
259	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	259	\N	2024-08-28 00:28:43.913047+00	2024-08-28 00:28:43.913047+00	\N
260	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	260	\N	2024-08-28 00:28:43.913568+00	2024-08-28 00:28:43.913568+00	\N
261	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	261	\N	2024-08-28 00:28:43.914083+00	2024-08-28 00:28:43.914083+00	\N
262	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	262	\N	2024-08-28 00:28:43.914606+00	2024-08-28 00:28:43.914606+00	\N
263	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	263	\N	2024-08-28 00:28:43.915566+00	2024-08-28 00:28:43.915566+00	\N
264	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	264	\N	2024-08-28 00:28:43.916164+00	2024-08-28 00:28:43.916164+00	\N
265	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	265	\N	2024-08-28 00:28:43.916682+00	2024-08-28 00:28:43.916682+00	\N
266	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	266	\N	2024-08-28 00:28:43.917273+00	2024-08-28 00:28:43.917273+00	\N
267	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	267	\N	2024-08-28 00:28:43.917874+00	2024-08-28 00:28:43.917874+00	\N
268	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	268	\N	2024-08-28 00:28:43.918448+00	2024-08-28 00:28:43.918448+00	\N
269	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	269	\N	2024-08-28 00:28:43.918984+00	2024-08-28 00:28:43.918984+00	\N
270	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	270	\N	2024-08-28 00:28:43.919486+00	2024-08-28 00:28:43.919486+00	\N
271	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	271	\N	2024-08-28 00:28:43.919978+00	2024-08-28 00:28:43.919978+00	\N
272	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	272	\N	2024-08-28 00:28:43.920529+00	2024-08-28 00:28:43.920529+00	\N
273	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	273	\N	2024-08-28 00:28:43.92102+00	2024-08-28 00:28:43.92102+00	\N
274	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	274	\N	2024-08-28 00:28:43.921524+00	2024-08-28 00:28:43.921524+00	\N
275	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	275	\N	2024-08-28 00:28:43.922023+00	2024-08-28 00:28:43.922023+00	\N
276	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	276	\N	2024-08-28 00:28:43.922541+00	2024-08-28 00:28:43.922541+00	\N
277	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	277	\N	2024-08-28 00:28:43.923124+00	2024-08-28 00:28:43.923124+00	\N
278	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	278	\N	2024-08-28 00:28:43.923624+00	2024-08-28 00:28:43.923624+00	\N
279	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	279	\N	2024-08-28 00:28:43.924123+00	2024-08-28 00:28:43.924123+00	\N
280	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	280	\N	2024-08-28 00:28:43.924651+00	2024-08-28 00:28:43.924651+00	\N
281	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	281	\N	2024-08-28 00:28:43.925133+00	2024-08-28 00:28:43.925133+00	\N
282	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	282	\N	2024-08-28 00:28:43.925687+00	2024-08-28 00:28:43.925687+00	\N
283	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	283	\N	2024-08-28 00:28:43.926171+00	2024-08-28 00:28:43.926171+00	\N
284	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	284	\N	2024-08-28 00:28:43.926738+00	2024-08-28 00:28:43.926738+00	\N
285	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	285	\N	2024-08-28 00:28:43.927296+00	2024-08-28 00:28:43.927296+00	\N
286	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	286	\N	2024-08-28 00:28:43.92781+00	2024-08-28 00:28:43.92781+00	\N
287	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	287	\N	2024-08-28 00:28:43.928356+00	2024-08-28 00:28:43.928356+00	\N
288	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	288	\N	2024-08-28 00:28:43.928966+00	2024-08-28 00:28:43.928966+00	\N
289	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	289	\N	2024-08-28 00:28:43.929728+00	2024-08-28 00:28:43.929728+00	\N
290	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	290	\N	2024-08-28 00:28:43.930439+00	2024-08-28 00:28:43.930439+00	\N
291	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	291	\N	2024-08-28 00:28:43.931326+00	2024-08-28 00:28:43.931326+00	\N
292	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	292	\N	2024-08-28 00:28:43.931993+00	2024-08-28 00:28:43.931993+00	\N
293	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	293	\N	2024-08-28 00:28:43.93265+00	2024-08-28 00:28:43.93265+00	\N
294	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	294	\N	2024-08-28 00:28:43.933274+00	2024-08-28 00:28:43.933274+00	\N
295	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	295	\N	2024-08-28 00:28:43.933846+00	2024-08-28 00:28:43.933846+00	\N
296	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	296	\N	2024-08-28 00:28:43.934386+00	2024-08-28 00:28:43.934386+00	\N
297	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	297	\N	2024-08-28 00:28:43.934926+00	2024-08-28 00:28:43.934926+00	\N
298	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	298	\N	2024-08-28 00:28:43.93548+00	2024-08-28 00:28:43.93548+00	\N
299	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	299	\N	2024-08-28 00:28:43.936031+00	2024-08-28 00:28:43.936031+00	\N
300	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	300	\N	2024-08-28 00:28:43.93656+00	2024-08-28 00:28:43.93656+00	\N
301	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	301	\N	2024-08-28 00:28:43.937209+00	2024-08-28 00:28:43.937209+00	\N
302	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	302	\N	2024-08-28 00:28:43.937876+00	2024-08-28 00:28:43.937876+00	\N
303	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	303	\N	2024-08-28 00:28:43.938426+00	2024-08-28 00:28:43.938426+00	\N
304	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	304	\N	2024-08-28 00:28:43.938933+00	2024-08-28 00:28:43.938933+00	\N
305	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	305	\N	2024-08-28 00:28:43.939432+00	2024-08-28 00:28:43.939432+00	\N
306	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	306	\N	2024-08-28 00:28:43.940024+00	2024-08-28 00:28:43.940024+00	\N
307	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	307	\N	2024-08-28 00:28:43.940519+00	2024-08-28 00:28:43.940519+00	\N
308	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	308	\N	2024-08-28 00:28:43.941041+00	2024-08-28 00:28:43.941041+00	\N
309	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	309	\N	2024-08-28 00:28:43.94158+00	2024-08-28 00:28:43.94158+00	\N
310	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	310	\N	2024-08-28 00:28:43.942084+00	2024-08-28 00:28:43.942084+00	\N
311	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	311	\N	2024-08-28 00:28:43.942571+00	2024-08-28 00:28:43.942571+00	\N
312	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	312	\N	2024-08-28 00:28:43.943183+00	2024-08-28 00:28:43.943183+00	\N
313	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	313	\N	2024-08-28 00:28:43.943729+00	2024-08-28 00:28:43.943729+00	\N
314	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	314	\N	2024-08-28 00:28:43.944245+00	2024-08-28 00:28:43.944245+00	\N
315	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	315	\N	2024-08-28 00:28:43.944778+00	2024-08-28 00:28:43.944778+00	\N
316	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	316	\N	2024-08-28 00:28:43.945321+00	2024-08-28 00:28:43.945321+00	\N
317	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	317	\N	2024-08-28 00:28:43.945867+00	2024-08-28 00:28:43.945867+00	\N
318	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	318	\N	2024-08-28 00:28:43.946435+00	2024-08-28 00:28:43.946435+00	\N
319	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	319	\N	2024-08-28 00:28:43.947537+00	2024-08-28 00:28:43.947537+00	\N
320	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	320	\N	2024-08-28 00:28:43.948108+00	2024-08-28 00:28:43.948108+00	\N
321	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	321	\N	2024-08-28 00:28:43.948889+00	2024-08-28 00:28:43.948889+00	\N
322	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	322	\N	2024-08-28 00:28:43.949397+00	2024-08-28 00:28:43.949397+00	\N
323	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	323	\N	2024-08-28 00:28:43.950018+00	2024-08-28 00:28:43.950018+00	\N
324	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	324	\N	2024-08-28 00:28:43.950589+00	2024-08-28 00:28:43.950589+00	\N
325	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	325	\N	2024-08-28 00:28:43.9512+00	2024-08-28 00:28:43.9512+00	\N
326	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	326	\N	2024-08-28 00:28:43.951768+00	2024-08-28 00:28:43.951768+00	\N
327	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	327	\N	2024-08-28 00:28:43.952296+00	2024-08-28 00:28:43.952296+00	\N
328	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	328	\N	2024-08-28 00:28:43.952864+00	2024-08-28 00:28:43.952864+00	\N
329	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	329	\N	2024-08-28 00:28:43.953425+00	2024-08-28 00:28:43.953425+00	\N
330	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	330	\N	2024-08-28 00:28:43.954005+00	2024-08-28 00:28:43.954005+00	\N
331	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	331	\N	2024-08-28 00:28:43.954586+00	2024-08-28 00:28:43.954586+00	\N
332	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	332	\N	2024-08-28 00:28:43.955187+00	2024-08-28 00:28:43.955187+00	\N
333	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	333	\N	2024-08-28 00:28:43.9557+00	2024-08-28 00:28:43.9557+00	\N
334	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	334	\N	2024-08-28 00:28:43.956271+00	2024-08-28 00:28:43.956271+00	\N
335	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	335	\N	2024-08-28 00:28:43.95692+00	2024-08-28 00:28:43.95692+00	\N
336	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	336	\N	2024-08-28 00:28:43.957443+00	2024-08-28 00:28:43.957443+00	\N
337	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	337	\N	2024-08-28 00:28:43.958004+00	2024-08-28 00:28:43.958004+00	\N
338	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	338	\N	2024-08-28 00:28:43.958612+00	2024-08-28 00:28:43.958612+00	\N
339	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	339	\N	2024-08-28 00:28:43.959215+00	2024-08-28 00:28:43.959215+00	\N
340	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	340	\N	2024-08-28 00:28:43.959746+00	2024-08-28 00:28:43.959746+00	\N
341	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	341	\N	2024-08-28 00:28:43.960361+00	2024-08-28 00:28:43.960361+00	\N
342	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	342	\N	2024-08-28 00:28:43.960994+00	2024-08-28 00:28:43.960994+00	\N
343	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	343	\N	2024-08-28 00:28:43.961551+00	2024-08-28 00:28:43.961551+00	\N
344	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	344	\N	2024-08-28 00:28:43.962165+00	2024-08-28 00:28:43.962165+00	\N
345	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	345	\N	2024-08-28 00:28:43.962722+00	2024-08-28 00:28:43.962722+00	\N
346	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	346	\N	2024-08-28 00:28:43.963308+00	2024-08-28 00:28:43.963308+00	\N
347	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	347	\N	2024-08-28 00:28:43.963905+00	2024-08-28 00:28:43.963905+00	\N
348	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	348	\N	2024-08-28 00:28:43.964471+00	2024-08-28 00:28:43.964471+00	\N
349	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	349	\N	2024-08-28 00:28:43.965027+00	2024-08-28 00:28:43.965027+00	\N
350	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	350	\N	2024-08-28 00:28:43.965755+00	2024-08-28 00:28:43.965755+00	\N
351	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	351	\N	2024-08-28 00:28:43.966262+00	2024-08-28 00:28:43.966262+00	\N
352	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	352	\N	2024-08-28 00:28:43.966795+00	2024-08-28 00:28:43.966795+00	\N
353	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	353	\N	2024-08-28 00:28:43.967356+00	2024-08-28 00:28:43.967356+00	\N
354	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	354	\N	2024-08-28 00:28:43.967917+00	2024-08-28 00:28:43.967917+00	\N
355	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	355	\N	2024-08-28 00:28:43.968638+00	2024-08-28 00:28:43.968638+00	\N
356	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	356	\N	2024-08-28 00:28:43.969223+00	2024-08-28 00:28:43.969223+00	\N
357	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	357	\N	2024-08-28 00:28:43.969839+00	2024-08-28 00:28:43.969839+00	\N
358	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	358	\N	2024-08-28 00:28:43.970451+00	2024-08-28 00:28:43.970451+00	\N
359	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	359	\N	2024-08-28 00:28:43.971075+00	2024-08-28 00:28:43.971075+00	\N
360	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	360	\N	2024-08-28 00:28:43.971604+00	2024-08-28 00:28:43.971604+00	\N
361	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	361	\N	2024-08-28 00:28:43.972176+00	2024-08-28 00:28:43.972176+00	\N
362	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	362	\N	2024-08-28 00:28:43.972728+00	2024-08-28 00:28:43.972728+00	\N
363	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	363	\N	2024-08-28 00:28:43.973233+00	2024-08-28 00:28:43.973233+00	\N
364	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	364	\N	2024-08-28 00:28:43.973807+00	2024-08-28 00:28:43.973807+00	\N
365	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	365	\N	2024-08-28 00:28:43.974409+00	2024-08-28 00:28:43.974409+00	\N
366	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	366	\N	2024-08-28 00:28:43.974895+00	2024-08-28 00:28:43.974895+00	\N
367	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	367	\N	2024-08-28 00:28:43.975385+00	2024-08-28 00:28:43.975385+00	\N
368	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	368	\N	2024-08-28 00:28:43.975895+00	2024-08-28 00:28:43.975895+00	\N
369	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	369	\N	2024-08-28 00:28:43.976377+00	2024-08-28 00:28:43.976377+00	\N
370	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	370	\N	2024-08-28 00:28:43.976856+00	2024-08-28 00:28:43.976856+00	\N
371	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	371	\N	2024-08-28 00:28:43.977343+00	2024-08-28 00:28:43.977343+00	\N
372	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	372	\N	2024-08-28 00:28:43.977882+00	2024-08-28 00:28:43.977882+00	\N
373	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	373	\N	2024-08-28 00:28:43.978436+00	2024-08-28 00:28:43.978436+00	\N
374	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	374	\N	2024-08-28 00:28:43.978925+00	2024-08-28 00:28:43.978925+00	\N
375	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	375	\N	2024-08-28 00:28:43.979411+00	2024-08-28 00:28:43.979411+00	\N
376	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	376	\N	2024-08-28 00:28:43.97992+00	2024-08-28 00:28:43.97992+00	\N
377	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	377	\N	2024-08-28 00:28:43.980485+00	2024-08-28 00:28:43.980485+00	\N
378	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	378	\N	2024-08-28 00:28:43.981025+00	2024-08-28 00:28:43.981025+00	\N
379	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	379	\N	2024-08-28 00:28:43.98166+00	2024-08-28 00:28:43.98166+00	\N
380	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	380	\N	2024-08-28 00:28:43.982205+00	2024-08-28 00:28:43.982205+00	\N
381	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	381	\N	2024-08-28 00:28:43.982713+00	2024-08-28 00:28:43.982713+00	\N
382	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	382	\N	2024-08-28 00:28:43.983218+00	2024-08-28 00:28:43.983218+00	\N
383	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	383	\N	2024-08-28 00:28:43.983722+00	2024-08-28 00:28:43.983722+00	\N
384	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	384	\N	2024-08-28 00:28:43.984241+00	2024-08-28 00:28:43.984241+00	\N
385	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	385	\N	2024-08-28 00:28:43.984786+00	2024-08-28 00:28:43.984786+00	\N
386	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	386	\N	2024-08-28 00:28:43.985313+00	2024-08-28 00:28:43.985313+00	\N
387	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	387	\N	2024-08-28 00:28:43.985834+00	2024-08-28 00:28:43.985834+00	\N
388	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	388	\N	2024-08-28 00:28:43.986337+00	2024-08-28 00:28:43.986337+00	\N
389	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	389	\N	2024-08-28 00:28:43.986847+00	2024-08-28 00:28:43.986847+00	\N
390	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	390	\N	2024-08-28 00:28:43.987329+00	2024-08-28 00:28:43.987329+00	\N
391	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	391	\N	2024-08-28 00:28:43.98782+00	2024-08-28 00:28:43.98782+00	\N
392	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	392	\N	2024-08-28 00:28:43.988344+00	2024-08-28 00:28:43.988344+00	\N
393	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	393	\N	2024-08-28 00:28:43.988877+00	2024-08-28 00:28:43.988877+00	\N
394	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	394	\N	2024-08-28 00:28:43.989499+00	2024-08-28 00:28:43.989499+00	\N
395	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	395	\N	2024-08-28 00:28:43.990055+00	2024-08-28 00:28:43.990055+00	\N
396	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	396	\N	2024-08-28 00:28:43.990552+00	2024-08-28 00:28:43.990552+00	\N
397	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	397	\N	2024-08-28 00:28:43.991099+00	2024-08-28 00:28:43.991099+00	\N
398	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	398	\N	2024-08-28 00:28:43.991646+00	2024-08-28 00:28:43.991646+00	\N
399	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	399	\N	2024-08-28 00:28:43.992191+00	2024-08-28 00:28:43.992191+00	\N
400	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	400	\N	2024-08-28 00:28:43.992683+00	2024-08-28 00:28:43.992683+00	\N
401	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	401	\N	2024-08-28 00:28:43.993204+00	2024-08-28 00:28:43.993204+00	\N
402	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	402	\N	2024-08-28 00:28:43.9938+00	2024-08-28 00:28:43.9938+00	\N
403	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	403	\N	2024-08-28 00:28:43.994325+00	2024-08-28 00:28:43.994325+00	\N
404	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	404	\N	2024-08-28 00:28:43.994918+00	2024-08-28 00:28:43.994918+00	\N
405	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	405	\N	2024-08-28 00:28:43.995494+00	2024-08-28 00:28:43.995494+00	\N
406	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	406	\N	2024-08-28 00:28:43.996084+00	2024-08-28 00:28:43.996084+00	\N
407	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	407	\N	2024-08-28 00:28:43.996726+00	2024-08-28 00:28:43.996726+00	\N
408	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	408	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
409	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	408	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
410	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	408	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
411	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	408	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
412	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	408	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
413	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	409	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
414	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	409	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
415	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	409	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
416	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	409	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
417	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	409	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
418	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	410	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
419	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	410	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
420	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	410	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
421	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	410	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
422	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	410	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
423	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	411	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
424	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	411	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
425	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	411	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
426	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	411	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
427	The answer is A	[{"_id": {"$oid": "5ccfbc95d61b9d689328c530"}, "txt": "A", "val": "a"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52f"}, "txt": "B", "val": "b"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52e"}, "txt": "C", "val": "c"}, {"_id": {"$oid": "5ccfbc95d61b9d689328c52d"}, "txt": "D", "val": "d"}]	a	411	\N	2025-11-17 16:21:38.381483+00	2025-11-17 16:21:38.381483+00	\N
428	What religion is the largest of the three main branches of Christianity, centered in Rome and led by the pope and found most often in Europe, the Americas, sub-Saharan Africa, and parts of East Asia?	[{"txt": "Protestantism ", "val": "a"}, {"txt": "Catholicism", "val": "b"}, {"txt": "Eastern Orthodoxy", "val": "c"}, {"txt": "Restorationism", "val": "d"}]	b	412	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
429	What is the Mandate of Heaven?	[{"txt": "A mandatory public service system in the Inca Empire requiring all people below the age of 50 to serve for two months out of the year.", "val": "a"}, {"txt": "It rejects the first three Sunni caliphs and regards Ali, the fourth caliph, as Muhammad’s first true successor.", "val": "b"}, {"txt": "Ancient Chinese concept stating that the right to rule was granted by the heavens. It was used to explain the rise of every Chinese dynasty, including the Qing in 1644. ", "val": "c"}, {"txt": "A political doctrine in defense of monarchical absolutism, which asserted that kings derived their authority from God and could not therefore be held accountable for their actions by any earthly authority such as a parliament.", "val": "d"}]	c	413	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
430	This trade network started in the 400s and 500s. It thrived due to an organized network of camel caravans carrying gold, salt, cloth, slaves, and other valuables. It allowed the kingdoms of Ghana and Mali to thrive, and as Islam spread to Africa, allowed its teachings to impact the lives of kings and traders.	[{"txt": "Trans-Saharan trade", "val": "a"}, {"txt": "The Tea Horse Road", "val": "b"}, {"txt": "Silk Road", "val": "c"}, {"txt": "The Salt Route", "val": "d"}]	a	414	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
431	This political and economic system developed as a result of the decentralization and collapse of the Western Roman Empire. Under this system lords, usually noblemen, protected vassals in exchange for mandatory labor or military service. Vassals received a fief, or grant of land. 	[{"txt": "Manorialism", "val": "a"}, {"txt": "Caste system", "val": "b"}, {"txt": "Popular sovereignty", "val": "c"}, {"txt": "Feudalism", "val": "d"}]	d	415	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
432	This group of Anatolian Turks who, in their dedication to Islam, attacked the weakening Byzantine Empire and captured Constantinople in 1453. They also expanded to create an empire in the Middle East and Southeast Europe and ultimately collapsed after World War I.	[{"txt": "Carthaginians", "val": "a"}, {"txt": "Tunisians", "val": "b"}, {"txt": "Ottomans", "val": "c"}, {"txt": "Moors", "val": "d"}]	c	416	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
433	This disease spread from China to Europe through rats and decimated Europe’s population. It ended the feudal system and led many people to question religion.	[{"txt": "Avian Flu", "val": "a"}, {"txt": "Bubonic plague", "val": "b"}, {"txt": "Tuberculosis", "val": "c"}, {"txt": "Rabies", "val": "d"}]	b	417	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
434	These large, investor-backed companies sponsored European exploration and colonization in the seventeenth and eighteenth centuries. They are precursors to modern corporations and a famous example is the British East India Company.	[{"txt": "Joint-stock companies", "val": "a"}, {"txt": "Government Company", "val": "b"}, {"txt": "Partnership companies", "val": "c"}, {"txt": "Limited Liability Company", "val": "d"}]	a	418	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
435	Name the chemical explosive developed by the Chinese and spread along trade routes like the Silk Road. Europeans mixed this chemical with a slow-burning propellant to maximize its use in weapons.	[{"txt": "Gunpowder", "val": "a"}, {"txt": "Acid", "val": "b"}, {"txt": "Mustard gas", "val": "c"}, {"txt": "Zinc Oxide", "val": "d"}]	a	419	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
436	What was the trade route between Europe and Africa (manufactured goods), Africa and the New World (enslaved peoples), and the New World and Europe (raw materials like precious metals, sugar, and other agricultural products)?	[{"txt": "Pre-Columbian trade", "val": "a"}, {"txt": "Triangular trade", "val": "b"}, {"txt": "Grand Trunk Road", "val": "c"}, {"txt": "Silk Road", "val": "d"}]	b	420	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
437	Movement questioning the practices of the Catholic Church during a period of social upheaval, particularly the selling of indulgences.	[{"txt": "Counter-Reformation", "val": "a"}, {"txt": "Quaker Reformation", "val": "b"}, {"txt": "Renaissance", "val": "c"}, {"txt": "Protestant Reformation", "val": "d"}]	d	421	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
438	Name the conflict between American colonists and the British government, caused by growing resentments based on taxation and governing policies. This conflict ultimately ended in American independence and the first large-scale democracy since ancient Greece.	[{"txt": "Haitian Revolution", "val": "a"}, {"txt": "Enlightenment", "val": "b"}, {"txt": "American Revolution", "val": "c"}, {"txt": "French Revolution", "val": "d"}]	c	422	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
439	Who was the Scottish economist whose 1776 work The Wealth of Nations advocated a laissez-faire policy toward economics (minimal government interference), making him one of the fathers of modern capitalism. 	[{"txt": "Alexander Hamilton", "val": "a"}, {"txt": "Adam Smith", "val": "b"}, {"txt": "John Locke", "val": "c"}, {"txt": "Thomas Hobbes", "val": "d"}]	b	423	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
440	What is the political and economic ideology based on Enlightenment philosophies that advocated for constitutional government, separation of powers, and natural rights, as well as limited government involvement in the regulation of the new industrialized economy?	[{"txt": "Liberalism", "val": "a"}, {"txt": "Socialism", "val": "b"}, {"txt": "Communism", "val": "c"}, {"txt": "Capitalism", "val": "d"}]	a	424	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
441	What is the name of the conflict waged between China and Great Britain in 1839 after Chinese customs officials refused British imports of Indian opium due to the addictive effects it had on Chinese workers? This war weakened the Qing Dynasty and made China more vulnerable to unequal trade with the West. 	[{"txt": "Second Opium War", "val": "a"}, {"txt": "Tanzimât Movement", "val": "b"}, {"txt": "Meiji Restoration", "val": "c"}, {"txt": "First Opium War", "val": "d"}]	d	425	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
442	What is the policy of a country extending its rule over other countries, often by force?	[{"txt": "Indentured servants", "val": "a"}, {"txt": "Nationalism", "val": "b"}, {"txt": "Imperialism", "val": "c"}, {"txt": "Social Darwinism", "val": "d"}]	c	426	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
443	What was the process by which slavery was abolished and slaves were granted freedom? This was partly the result of a new political movement that found slavery to be incompatible with Enlightenment ideals.	[{"txt": "Emancipation of slaves", "val": "a"}, {"txt": "Feminism", "val": "b"}, {"txt": "Communism", "val": "c"}, {"txt": "Due Process", "val": "d"}]	a	427	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
444	A formal system of treaties binding participant states to mutual military aid in the case of attack by a third party. 	[{"txt": "Alliances", "val": "a"}, {"txt": "Militarism", "val": "b"}, {"txt": "World War I", "val": "c"}, {"txt": "Total war", "val": "d"}]	a	428	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
445	Select the governmental system organized around extreme nationalism, militarism, and consolidation of state power in a single charismatic leader. 	[{"txt": "Dictatorship", "val": "a"}, {"txt": "Fascism", "val": "b"}, {"txt": "Socialism", "val": "c"}, {"txt": "Representative Democracy", "val": "d"}]	b	429	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
446	Name the leader of the Bolsheviks in Russia during World War I. He seized power in 1917 and created the Union of Soviet Socialist Republics (USSR). 	[{"txt": "Benito Mussolini", "val": "a"}, {"txt": "Joseph Stalin", "val": "b"}, {"txt": "Vladimir Lenin", "val": "c"}, {"txt": "Matteo Renzi", "val": "d"}]	c	430	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
447	These regional conflicts typically involve tacit or hidden support from major powers who are antagonistic to one another but not openly at war. These conflicts were particularly common during the Cold War era.	[{"txt": "Proxy wars", "val": "a"}, {"txt": "Warsaw Pact", "val": "b"}, {"txt": "Guerrilla warfare", "val": "c"}, {"txt": "Non-Aligned Movement", "val": "d"}]	a	431	\N	2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
448	Which of the following had the greatest impact in shaping Native American Culture?	[{"txt": "Tribal warfare", "val": "a"}, {"txt": "Northwest Passage", "val": "b"}, {"txt": "Middle Passage", "val": "c"}, {"txt": "Nature & Environment", "val": "d"}]	d	432		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
449	What did Governor John Winthrop mean when he said that the Massachusetts Bay Colony  "shall be as a city upon a hill"?	[{"txt": "That it made more economic sense to build towns and cities at higher elevations to avoid flooding damage", "val": "a"}, {"txt": "To build a model religious community based on Quaker beliefs and values", "val": "b"}, {"txt": "To build a model religious community based on Puritan beliefs and values", "val": "c"}, {"txt": "To build a city with strong defenses that could repel enemy attacks", "val": "d"}]	c	433		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
450	Which of the following best describes the way in which the French and Indian War helped the American colonists in their pursuit of independence from the British Empire?	[{"txt": "After the costly war Britain was less interested in maintaining a presence in the American colonies", "val": "a"}, {"txt": "The British military gained valuable experience fighting all over the world", "val": "b"}, {"txt": "Britain stopped trading with the American colonies immediately following the French and Indian War", "val": "c"}, {"txt": "The American colonial military gained valuable experience fighting alongside the British ", "val": "d"}]	d	434		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
451	Which of the following best summarizes the results from the Election of 1800?	[{"txt": "Thomas Jefferson won the presidency in a landslide", "val": "a"}, {"txt": "Thomas Jefferson and Aaron Burr tied in the Electoral College; the House of Representatives broke the tie and elected Thomas Jefferson", "val": "b"}, {"txt": "Thomas Jefferson and Aaron Burr tied in the Electoral College; the House of Representatives broke the tie and elected Aaron Burr", "val": "c"}, {"txt": "Thomas Jefferson and Aaron Burr tied in the popular vote, so the Electoral College had to be created to break the tie and eventually elect Thomas Jefferson", "val": "d"}]	b	435		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
452	What was the main reason that Lincoln waged a war against the South?	[{"txt": "To bring the Confederate States back under laws and control of the US", "val": "a"}, {"txt": "To wipe out the Confederacy and destroy the southern states", "val": "b"}, {"txt": "To abolish slavery throughout the United States", "val": "c"}, {"txt": "To defend the North from southern aggression", "val": "d"}]	a	436		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
453	What did the Supreme Court hold in Plessy v. Ferguson (1896)?	[{"txt": "Children were allowed to work late night hours in factories", "val": "a"}, {"txt": "Women not being able to vote was constitutional ", "val": "b"}, {"txt": "Racial segregation under the “separate but equal” doctrine was constitutional", "val": "c"}, {"txt": "Minimum wage laws were unconstitutional", "val": "d"}]	c	437		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
454	What act is held responsible for starting World War I?	[{"txt": "The spread of communism", "val": "a"}, {"txt": "The assassination of Archduke Franz Ferdinand", "val": "b"}, {"txt": "The bombing of Pearl Harbor", "val": "c"}, {"txt": "America's political interventions in South America", "val": "d"}]	b	438		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
455	Why did the Japanese attack Pearl Harbor?	[{"txt": "They hoped to use the island as a base to invade the U.S. ", "val": "a"}, {"txt": "The attack was meant to cripple the U.S. fleet.", "val": "b"}, {"txt": "They were responding to the Battle of Midway in 1941.", "val": "c"}, {"txt": "The Japanese were reacting to the U.S. involvement in World War II.", "val": "d"}]	b	439		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
456	What was the central fear that led to the Red Scare in the late 1940s and early 1950s?	[{"txt": "The fear of a full-scale military conflict in China", "val": "a"}, {"txt": "The fear that the Republicans in Congress were going to impeach President Truman", "val": "b"}, {"txt": "The fear of a stock market crash followed by another depression", "val": "c"}, {"txt": "The fear that communists were infiltrating all areas of American society", "val": "d"}]	d	440		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
457	What was the significance of the Supreme Court's decision in the 1966 Miranda case?	[{"txt": "Guaranteed certain rights to people being questioned by police.", "val": "a"}, {"txt": "Legalized abortion in the U.S.", "val": "b"}, {"txt": "Ended state-sanctioned prayer in the U.S.", "val": "c"}, {"txt": "Ended racial segregation in the U.S,.", "val": "d"}]	a	441		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
458	The Supreme Court in Brown v. Board of Education (1954) held that	[{"txt": "Separate but equal was unconstitutional", "val": "a"}, {"txt": "Public schools charging kids for books was unconstitutional", "val": "b"}, {"txt": "School prayer was no longer allowed in classrooms", "val": "c"}, {"txt": "Reading about communism in public schools was illegal", "val": "d"}]	a	442		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
459	Why did Richard Nixon become the first president to resign?	[{"txt": "He faced removal from office by Congress over his role covering up the Watergate break-in", "val": "a"}, {"txt": "He asked for a pardon from then-Vice President Ford", "val": "b"}, {"txt": "He sent troops into Cambodia without congressional approval", "val": "c"}, {"txt": "He approved wage and price controls on the U.S. economy", "val": "d"}]	a	443		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
460	Who was the first woman Supreme Court justice and which president nominated her?	[{"txt": "Ruth Bader Ginsburg and Bill Clinton ", "val": "a"}, {"txt": "Ruth Bader Ginsburg and Gerald Ford", "val": "b"}, {"txt": "Sandra Day O'Connor and Jimmy Carter", "val": "c"}, {"txt": "Sandra Day O'Connor and  Ronald Reagan", "val": "d"}]	d	444		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
461	Why did the US get involved during Operation Desert Storm?	[{"txt": "They wanted to provide reinforcements to Afghanistan", "val": "a"}, {"txt": "U.S. business interests especially in the Middle East were at risk", "val": "b"}, {"txt": "There were contrabands being shipped from Europe to the Middle East", "val": "c"}, {"txt": "The US led forces wanted to respond to the Iraqi invasion and the annexation of Kuwait.", "val": "d"}]	d	445		2026-07-15 13:51:40.347616+00	2026-07-15 13:51:40.347616+00	\N
\.


--
-- Data for Name: quiz_review_materials; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.quiz_review_materials (id, quiz_id, title, pdf, image, created_at, updated_at) FROM stdin;
1	1	Topics & Resources	https://cdn.upchieve.org/review-materials/prealgebra-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/prealgebra-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
2	1	Concept Review	https://cdn.upchieve.org/review-materials/prealgebra-concept-review.pdf	https://cdn.upchieve.org/review-materials/prealgebra-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
3	2	Topics & Resources	https://cdn.upchieve.org/review-materials/statistics-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/statistics-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
4	2	Concept Review	https://cdn.upchieve.org/review-materials/statistics-concept-review.pdf	https://cdn.upchieve.org/review-materials/statistics-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
5	3	Topics & Resources	https://cdn.upchieve.org/review-materials/geometry-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/geometry-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
6	3	Concept Review	https://cdn.upchieve.org/review-materials/geometry-concept-review.pdf	https://cdn.upchieve.org/review-materials/geometry-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
7	4	Topics & Resources	https://cdn.upchieve.org/review-materials/biology-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/biology-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
8	4	Concept Review	https://cdn.upchieve.org/review-materials/biology-concept-review.pdf	https://cdn.upchieve.org/review-materials/biology-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
9	5	Topics & Resources	https://cdn.upchieve.org/review-materials/chemistry-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/chemistry-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
10	5	Concept Review	https://cdn.upchieve.org/review-materials/chemistry-concept-review.pdf	https://cdn.upchieve.org/review-materials/chemistry-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
11	6	Topics & Resources	https://cdn.upchieve.org/review-materials/physicsone-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/physicsone-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
12	6	Concept Review	https://cdn.upchieve.org/review-materials/physicsone-concept-review.pdf	https://cdn.upchieve.org/review-materials/physicsone-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
13	7	Topics & Resources	https://cdn.upchieve.org/review-materials/physicstwo-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/physicstwo-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
14	7	Concept Review	https://cdn.upchieve.org/review-materials/physicstwo-concept-review.pdf	https://cdn.upchieve.org/review-materials/physicstwo-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
15	8	Topics & Resources	https://cdn.upchieve.org/review-materials/environmentalscience-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/environmentalscience-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
16	8	Concept Review	https://cdn.upchieve.org/review-materials/environmentalscience-concept-review.pdf	https://cdn.upchieve.org/review-materials/environmentalscience-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
17	9	College Essays Review	https://cdn.upchieve.org/review-materials/college-essays-review.pdf	https://cdn.upchieve.org/review-materials/college-essays-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
18	27	College Applications Review	https://cdn.upchieve.org/review-materials/college-applications-review.pdf	https://cdn.upchieve.org/review-materials/college-applications-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
19	11	College Planning Review	https://cdn.upchieve.org/review-materials/college-planning-review.pdf	https://cdn.upchieve.org/review-materials/college-planning-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
20	12	SAT Math Review Guide	https://cdn.upchieve.org/review-materials/sat-math-review-guide.pdf	https://cdn.upchieve.org/review-materials/sat-math-review-guide.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
21	13	SAT Reading Review Guide	https://cdn.upchieve.org/review-materials/sat-reading-review-guide.pdf	https://cdn.upchieve.org/review-materials/sat-reading-review-guide.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
22	15	Humanities Essays Review Guide	https://cdn.upchieve.org/review-materials/humanities-essays-review-guide.pdf	https://cdn.upchieve.org/review-materials/humanities-essays-review-guide.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
23	16	Topics & Resources	https://cdn.upchieve.org/review-materials/algebraone-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/algebraone-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
24	16	Concept Review	https://cdn.upchieve.org/review-materials/algebraone-concept-review.pdf	https://cdn.upchieve.org/review-materials/algebraone-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
25	17	Topics & Resources	https://cdn.upchieve.org/review-materials/algebratwo-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/algebratwo-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
26	17	Concept Review	https://cdn.upchieve.org/review-materials/algebratwo-concept-review.pdf	https://cdn.upchieve.org/review-materials/algebratwo-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
27	18	Topics & Resources	https://cdn.upchieve.org/review-materials/trigonometry-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/trigonometry-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
28	18	Concept Review	https://cdn.upchieve.org/review-materials/trigonometry-concept-review.pdf	https://cdn.upchieve.org/review-materials/trigonometry-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
29	19	Topics & Resources	https://cdn.upchieve.org/review-materials/precalculus-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/precalculus-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
30	19	Concept Review	https://cdn.upchieve.org/review-materials/precalculus-concept-review.pdf	https://cdn.upchieve.org/review-materials/precalculus-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
31	20	Topics & Resources	https://cdn.upchieve.org/review-materials/calculusab-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/calculusab-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
32	20	Concept Review	https://cdn.upchieve.org/review-materials/calculusab-concept-review.pdf	https://cdn.upchieve.org/review-materials/calculusab-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
33	21	Topics & Resources	https://cdn.upchieve.org/review-materials/calculusbc-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/calculusbc-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
34	21	Concept Review	https://cdn.upchieve.org/review-materials/calculusbc-concept-review.pdf	https://cdn.upchieve.org/review-materials/calculusbc-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
35	23	Reading Review Guide	https://cdn.upchieve.org/review-materials/reading-review.pdf	https://cdn.upchieve.org/review-materials/reading-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
36	25	Financial Aid Review	https://cdn.upchieve.org/review-materials/financial-aid-review.pdf	https://cdn.upchieve.org/review-materials/financial-aid-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
37	10	Application Essays Review	https://cdn.upchieve.org/review-materials/application-essays-review.pdf	https://cdn.upchieve.org/review-materials/application-essays-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
38	27	College Applications Review	https://cdn.upchieve.org/review-materials/college-apps-review.pdf	https://cdn.upchieve.org/review-materials/college-apps-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
39	28	College List Review	https://cdn.upchieve.org/review-materials/college-list-review.pdf	https://cdn.upchieve.org/review-materials/college-list-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
40	29	College Prep Review	https://cdn.upchieve.org/review-materials/college-prep-review.pdf	https://cdn.upchieve.org/review-materials/college-prep-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
41	11	Essay Planning Review Guide	https://cdn.upchieve.org/review-materials/essay-planning-review.pdf	https://cdn.upchieve.org/review-materials/essay-planning-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
42	31	Essay Feedback Review Guide	https://cdn.upchieve.org/review-materials/essay-feedback-review.pdf	https://cdn.upchieve.org/review-materials/essay-feedback-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
43	32	Topics & Resources	https://cdn.upchieve.org/review-materials/ushistory-topics-and-resources.pdf	https://cdn.upchieve.org/review-materials/ushistory-topics-and-resources.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
44	32	Concept Review	https://cdn.upchieve.org/review-materials/ushistory-concept-review.pdf	https://cdn.upchieve.org/review-materials/ushistory-concept-review.png	2024-08-28 00:28:44.162638	2024-08-28 00:28:44.162638
45	37	World History Concept Review	https://cdn.upchieve.org/review-materials/worldhistory-concept-review.pdf	https://cdn.upchieve.org/review-materials/worldhistory-concept-review.png	2026-07-15 13:51:40.350426	2026-07-15 13:51:40.350426
\.


--
-- Data for Name: referrals; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.referrals (id, referred_by, user_id) FROM stdin;
1	\N	01919662-8804-8772-ecf7-b08dfa28c6e4
2	\N	01919662-8804-ad82-c517-37eaab0e19c2
3	\N	01919662-8804-9ccc-4601-1e98c09c946b
4	\N	01919662-8804-29c4-5ff7-cb6803c09fa6
5	\N	01919662-8804-9826-da53-f1b2a1e53205
6	\N	01919662-8804-cc87-1ee3-90a35b65414d
7	\N	01919662-885c-d39a-1749-5aaf18cf5d3b
8	\N	01919662-885c-2fca-264b-9558f5b20fe4
9	\N	01919662-885c-a174-3088-998111f7cc80
10	\N	0198c4d0-34aa-ef79-20b5-f1c6245c0b7c
11	\N	0198c4d1-f405-a71a-931c-e94965191c0a
12	\N	019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7
\.


--
-- Data for Name: required_email_domains; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.required_email_domains (id, domain, volunteer_partner_org_id, created_at, updated_at) FROM stdin;
01919662-87f8-6f69-dd55-785c6689283e	mailtrap.com	01919662-87f7-ecae-08ec-2d9b6c13ba3c	2024-08-28 00:28:45.432801+00	2024-08-28 00:28:45.432801+00
\.


--
-- Data for Name: roster_sis_ids; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.roster_sis_ids (user_id, sis_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: school_nces_metadata; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.school_nces_metadata (school_id, created_at, updated_at, school_year, st, sch_name, lea_name, leaid, ncessch, mcity, mzip, lcity, lzip, gslo, gshi, is_school_wide_title1, is_title1_eligible, national_school_lunch_program, total_students, nslp_direct_certification, frl_eligible, title1_school_status) FROM stdin;
\.


--
-- Data for Name: schools_sponsor_orgs; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.schools_sponsor_orgs (school_id, sponsor_org_id, created_at, updated_at) FROM stdin;
01919662-87fb-d63d-788d-7417e752f5d0	01919662-8800-b331-97c6-6521b0dfd65b	2024-08-28 00:28:45.441902+00	2024-08-28 00:28:45.441902+00
01919662-87fb-6ad2-8227-c1e38adf0907	01919662-8800-b551-5a07-9021855c490c	2024-08-28 00:28:45.442454+00	2024-08-28 00:28:45.442454+00
\.


--
-- Data for Name: schools_sponsor_orgs_instances; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.schools_sponsor_orgs_instances (school_id, sponsor_org_id, deactivated_on, created_at, updated_at, id) FROM stdin;
01919662-87fb-d63d-788d-7417e752f5d0	01919662-8800-b331-97c6-6521b0dfd65b	\N	2024-08-28 00:28:45.441902+00	2024-08-28 00:28:45.54121+00	01a0aae0-6d0f-4434-6578-048e0489c7f4
01919662-87fb-6ad2-8227-c1e38adf0907	01919662-8800-b551-5a07-9021855c490c	\N	2024-08-28 00:28:45.442454+00	2024-08-28 00:28:45.54121+00	01a0aae0-6d0f-2b6d-6bcd-091d101ecc2a
\.


--
-- Data for Name: session_audio; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_audio (id, session_id, resource_uri, student_joined_at, volunteer_joined_at, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: session_audio_transcript_messages; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_audio_transcript_messages (id, user_id, session_id, message, said_at) FROM stdin;
\.


--
-- Data for Name: session_editor_activity; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_editor_activity (id, session_id, user_id, source, created_at) FROM stdin;
\.


--
-- Data for Name: session_failed_joins; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_failed_joins (session_id, user_id, created_at, updated_at, reason, id) FROM stdin;
\.


--
-- Data for Name: session_last_seen; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_last_seen (session_id, user_id, last_seen_at) FROM stdin;
\.


--
-- Data for Name: session_meetings; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_meetings (id, external_id, provider, session_id, created_at, updated_at, recording_id, replaces_id) FROM stdin;
\.


--
-- Data for Name: session_messages; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_messages (id, sender_id, contents, session_id, created_at, updated_at, mongo_id) FROM stdin;
\.


--
-- Data for Name: session_message_translations; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_message_translations (id, session_id, session_message_id, source_language, target_language, translated_text, outcome, created_at, audio_transcript_message_id) FROM stdin;
\.


--
-- Data for Name: session_offers; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_offers (id, session_id, volunteer_id, offered_at, outcome, scorecard_version, closed_at, output, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: session_photos; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_photos (session_id, photo_key, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: session_reports; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_reports (id, report_reason_id, report_message, reporting_user_id, session_id, reported_user_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: session_review_reasons; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_review_reasons (session_id, session_flag_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: session_summaries; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_summaries (id, session_id, summary, user_type_id, created_at, updated_at, trace_id) FROM stdin;
\.


--
-- Data for Name: session_translation_languages; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_translation_languages (session_id, volunteer_id, student_language, volunteer_language, created_at) FROM stdin;
\.


--
-- Data for Name: session_voice_messages; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.session_voice_messages (id, session_id, sender_id, created_at, updated_at, transcript) FROM stdin;
\.


--
-- Data for Name: sessions_session_flags; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.sessions_session_flags (session_id, session_flag_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: students_assignments; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.students_assignments (user_id, assignment_id, submitted_at, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: sessions_students_assignments; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.sessions_students_assignments (session_id, user_id, assignment_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: shareable_domains; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.shareable_domains (id, domain, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: sponsor_orgs_upchieve_instances; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.sponsor_orgs_upchieve_instances (id, sponsor_org_id, deactivated_on, created_at, updated_at) FROM stdin;
01919662-8864-1f12-180a-2162ce8be82e	01919662-8800-b331-97c6-6521b0dfd65b	\N	2024-08-28 00:28:45.440675+00	2024-08-28 00:28:45.540466+00
01919662-8864-6235-3e1e-a2eceb59749d	01919662-8800-4db9-14f5-af9f5905aa03	\N	2024-08-28 00:28:45.441219+00	2024-08-28 00:28:45.540466+00
01919662-8864-8f82-22b2-643ec2ab1023	01919662-8800-b551-5a07-9021855c490c	\N	2024-08-28 00:28:45.441572+00	2024-08-28 00:28:45.540466+00
\.


--
-- Data for Name: sponsor_orgs_volunteer_partner_orgs_instances; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.sponsor_orgs_volunteer_partner_orgs_instances (sponsor_org_id, volunteer_partner_org_id, deactivated_on, created_at, updated_at, id) FROM stdin;
01919662-8800-b331-97c6-6521b0dfd65b	01919662-87f7-ecae-08ec-2d9b6c13ba3c	\N	2024-08-28 00:28:45.443793+00	2024-08-28 00:28:45.54186+00	01a0aae0-6d0f-6286-44a4-13d46779e712
\.


--
-- Data for Name: student_classes; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.student_classes (user_id, class_id, created_at, updated_at) FROM stdin;
01919662-885c-d39a-1749-5aaf18cf5d3b	0198c4d0-a6ae-994d-68be-e67ed2a99bad	2025-08-20 00:11:52.95565+00	2025-08-20 00:11:52.95565+00
01919662-885c-2fca-264b-9558f5b20fe4	0198c4d2-5ba3-f649-221b-0aa81900539b	2025-08-20 00:13:22.946335+00	2025-08-20 00:13:22.946335+00
\.


--
-- Data for Name: student_favorite_volunteers; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.student_favorite_volunteers (student_id, volunteer_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: student_partner_orgs_sponsor_orgs; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.student_partner_orgs_sponsor_orgs (student_partner_org_id, sponsor_org_id, created_at, updated_at) FROM stdin;
01919662-87dc-5f50-e53d-d0a5687d4bfc	01919662-8800-4db9-14f5-af9f5905aa03	2024-08-28 00:28:45.442865+00	2024-08-28 00:28:45.442865+00
01919662-87dc-5824-8bf6-e5e408bf6f40	01919662-8800-b551-5a07-9021855c490c	2024-08-28 00:28:45.443404+00	2024-08-28 00:28:45.443404+00
\.


--
-- Data for Name: student_partner_orgs_sponsor_orgs_instances; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.student_partner_orgs_sponsor_orgs_instances (student_partner_org_id, sponsor_org_id, deactivated_on, created_at, updated_at, id) FROM stdin;
01919662-87dc-5f50-e53d-d0a5687d4bfc	01919662-8800-4db9-14f5-af9f5905aa03	\N	2024-08-28 00:28:45.442865+00	2024-08-28 00:28:45.54087+00	01a0aae0-6d0f-f47f-4ba0-56e9f623e319
01919662-87dc-5824-8bf6-e5e408bf6f40	01919662-8800-b551-5a07-9021855c490c	\N	2024-08-28 00:28:45.443404+00	2024-08-28 00:28:45.54087+00	01a0aae0-6d0f-95d3-7d98-abc77fd22d9a
\.


--
-- Data for Name: student_partner_orgs_upchieve_instances; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.student_partner_orgs_upchieve_instances (id, student_partner_org_id, deactivated_on, created_at, updated_at) FROM stdin;
01919662-8862-ae41-6f56-d2d6e66527f5	01919662-87dc-1b9c-e053-326c64a2edbc	\N	2024-08-28 00:28:45.425445+00	2024-08-28 00:28:45.538178+00
01919662-8862-94e0-5ee0-699391f811f7	01919662-87dc-5f50-e53d-d0a5687d4bfc	\N	2024-08-28 00:28:45.427079+00	2024-08-28 00:28:45.538178+00
01919662-8862-2f4f-d76f-392d29d0c3ae	01919662-87dc-5824-8bf6-e5e408bf6f40	\N	2024-08-28 00:28:45.427843+00	2024-08-28 00:28:45.538178+00
01919662-8862-b42d-7766-1997312b24bd	01919662-87dc-9530-b5f1-ccc08f9bd619	\N	2024-08-28 00:28:45.428559+00	2024-08-28 00:28:45.538178+00
01919662-8862-c897-73b7-c572e028e537	01919662-87dc-57b3-892e-791e974fd03a	\N	2024-08-28 00:28:45.42937+00	2024-08-28 00:28:45.538178+00
01919662-8862-0c65-4eb4-6ca997769700	01919662-87fe-5dbc-4b00-412d50590a2b	\N	2024-08-28 00:28:45.43769+00	2024-08-28 00:28:45.538178+00
01919662-8862-44f3-dfb3-df2fb395ecfd	01919662-8800-b5d6-dff4-97b4627082b9	\N	2024-08-28 00:28:45.44006+00	2024-08-28 00:28:45.538178+00
\.


--
-- Data for Name: student_partner_orgs_volunteer_partner_orgs_instances; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.student_partner_orgs_volunteer_partner_orgs_instances (student_partner_org_id, volunteer_partner_org_id, deactivated_on, created_at, updated_at, id) FROM stdin;
01919662-87dc-1b9c-e053-326c64a2edbc	01919662-87f7-ecae-08ec-2d9b6c13ba3c	\N	2024-08-28 00:28:45.444321+00	2024-08-28 00:28:45.541532+00	01a0aae0-6d0f-b4e6-786f-7abf5bb82cad
\.


--
-- Data for Name: survey_questions; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.survey_questions (id, question_type_id, question_text, created_at, updated_at, response_display_text, replacement_column_1, replacement_column_2, display) FROM stdin;
7	1	Sorry to hear that, what happened?	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	\N	\N	\N	\N
9	1	Overall, how supportive was your coach today?	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	\N	\N	\N	\N
10	1	Overall, how much did your coach push you to do your best work today?	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	\N	\N	\N	\N
11	3	This can be about the web app, the Academic Coach who helped you, the services UPchieve offers, etc.	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	\N	\N	\N	\N
1	1	What is your primary goal for today's session?	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.123956+00	Their goal for the session:	\N	\N	\N
2	1	Where are you in the process of reaching your goal?	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.123956+00	How much progress they've made towards their goal:	\N	\N	\N
3	1	Overall, how do you feel about applying to college?	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.123956+00	How they feel about applying to college:	\N	\N	\N
4	1	How well do you understand the topic you want to talk about today?	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.123956+00	How well they understand the topic:	\N	\N	\N
17	1	Were there any student safety, academic integrity, or community guideline issues during this session?	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	\N	\N	\N	\N
18	1	Please select all that apply	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	\N	\N	\N	\N
19	3	This can be about the web app, the student you helped, technical issues, etc.	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	\N	\N	\N	\N
13	1	%s's goal for this session was to %s. Were you able to help them achieve their goal?	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.140339+00	\N	student_name	student_goal	\N
6	1	Your goal for this session was to %s. Did UPchieve help you achieve your goal?	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.140339+00	\N	student_goal	\N	\N
8	1	Would you like to favorite your coach %s?	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.140339+00	\N	coach_name	\N	\N
14	1	How do you think %s feels about %s at the end of this session?	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.140339+00	\N	student_name	subject_name	\N
15	1	How do you think %s feels about the %s at the end of this session?	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.140339+00	\N	student_name	subject_name	\N
16	1	How do you think %s feels about applying to college at the end of this session?	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.140339+00	\N	student_name	\N	\N
12	1	Overall, how do you feel about the %s section?	2024-08-28 00:28:44.123956+00	2024-08-28 00:28:44.140339+00	How they feel about %s:	subject_name	\N	\N
5	1	Overall, how do you feel about %s?	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.140339+00	How they feel about %s:	subject_name	\N	\N
20	1	Rate your analysis	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	\N	\N	\N	\N
21	1	What was the problem	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	\N	\N	\N	\N
22	3	Tell us more about the issue or how we can improve	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	\N	\N	\N	\N
23	3	What's your GPA right now?	2024-12-19 07:33:43.228852+00	2024-12-19 07:33:43.228852+00	\N	\N	\N	\N
24	3	What's your lowest grade this semester?	2024-12-19 07:33:43.228852+00	2024-12-19 07:33:43.228852+00	\N	\N	\N	\N
25	3	Where do you hope to go to college?	2024-12-19 07:33:43.228852+00	2024-12-19 07:33:43.228852+00	\N	\N	\N	\N
26	1	How confident are you about getting in?	2024-12-19 07:33:43.228852+00	2024-12-19 07:33:43.228852+00	\N	\N	\N	\N
27	3	What course is your lowest grade in (please be specific in the course name)?	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N	\N	\N	\N
28	3	How many AP courses are you taking this year?	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N	\N	\N	\N
29	3	How many IB courses are you taking this year?	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N	\N	\N	\N
30	3	How many Dual enrollment courses are you taking this year?	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N	\N	\N	\N
31	3	How many Honors courses are you taking this year?	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N	\N	\N	\N
32	1	What is your closest estimate of your current grades in school?	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N	\N	\N	\N
33	1	What is your lowest grade?	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N	\N	\N	\N
34	1	What subject is your lowest grade in?	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N	\N	\N	\N
35	1	Will you be the first person in your family to attend college?	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N	\N	\N	\N
36	1	Are you or have you ever been eligible for free or reduced price lunch at school?	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N	\N	\N	\N
37	1	Do you primarily speak English at home?	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N	\N	\N	\N
38	1	Do you have an IEP or 504 plan?	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N	\N	\N	\N
39	2	What is your ethnicity? (Select all that apply)	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N	\N	\N	\N
40	1	After this session, I want to keep working on %s.	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	\N	subject_name	\N	\N
41	1	During today's session, I felt like someone who can succeed in %s.	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	\N	subject_name	\N	\N
43	3	How far in school do you think you will get?	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	\N	\N	\N	\N
48	1	I can earn a 4-year degree	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	\N	\N	\N	\N
42	1	How confident are you right now that you can solve problems like the one you worked on today - on your own?	2026-05-13 18:00:23.391782+00	2026-11-24 21:22:43.377952+00	\N	\N	\N	scale
44	1	I feel like someone cares about how I'm doing academically	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.377952+00	How much they feel someone cares about how they're doing academically:	\N	\N	scale
45	1	I feel like I belong to the %s community	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.377952+00	How much they feel they belong to this subject's community:	topic_name	\N	scale
46	1	I can get accepted to a 4-year college/university	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.377952+00	How sure they are they can get accepted to a 4-year college:	\N	\N	scale
47	1	I belong at a 4-year college/university	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.377952+00	How much they feel they belong at a 4-year college:	\N	\N	scale
49	1	How confident are you right now that you can solve problems like the one you want to work on today - on your own?	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	How confident they are they can solve problems like this on their own:	\N	\N	scale
\.


--
-- Data for Name: survey_questions_question_tags; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.survey_questions_question_tags (id, survey_question_id, question_tag_id, created_at, updated_at) FROM stdin;
1	44	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
2	47	2	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
3	45	2	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
4	49	3	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
5	46	3	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
6	42	3	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
\.


--
-- Data for Name: survey_response_choices; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.survey_response_choices (id, score, choice_text, created_at, updated_at, display_image) FROM stdin;
1	0	Solve a specific question	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
2	0	Complete a homework assignment	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
3	0	Prepare for a quiz/test	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
4	0	Check my answers	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
7	0	Brainstorm or research an essay topic	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
8	0	Develop a thesis statement	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
9	0	Create an essay outline	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
10	0	Revise essay structure and ideas	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
11	0	Edit grammar	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
12	0	Improve my understanding of a text	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
13	0	Answer questions based on a text	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
14	0	Revise my response(s) to reading questions	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
15	0	Understand college requirements	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
16	0	Pick classes or extracurricular activities	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
17	0	Research majors or careers	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
18	0	Select colleges to apply to	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
19	0	Learn about financial aid and scholarships	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
20	0	Select a prompt and brainstorm topics	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
21	0	Create an outline	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
22	0	Understand the parts of an application	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
23	0	Create an application timeline	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
24	0	Work on an application	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
25	0	Prepare for an interview	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
26	0	Complete financial aid applications	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
27	0	Learn more about the exam	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
28	0	Work on a practice question(s)	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
29	0	Learn test taking strategies	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
31	1	I haven't started on this yet	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
32	2	I've done some work on this	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	\N
50	5	Extremely	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	\N
52	0	Rude coach	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	\N
53	0	Coach didn't know topic	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	\N
54	0	Coach slow to respond	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	\N
55	0	Ran out of time	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	\N
56	0	Tech issue	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	\N
58	0	Yes	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	\N
59	0	Maybe later	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	\N
5	0	Deepen my understanding of a topic	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.120318+00	\N
30	0	Deepen my understanding of a concept	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.120318+00	\N
60	0	I'm curious and want to learn something new	2024-08-28 00:28:44.121198+00	2024-08-28 00:28:44.121198+00	\N
61	3	Neutral	2024-08-28 00:28:44.122444+00	2024-08-28 00:28:44.122444+00	https://cdn.upchieve.org/site-images/emojis/neutral-emoji.svg
35	1	Stressed	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	https://cdn.upchieve.org/site-images/emojis/stressed-emoji.svg
36	2	Nervous	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	https://cdn.upchieve.org/site-images/emojis/nervous-emoji.svg
37	4	Optimistic	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	https://cdn.upchieve.org/site-images/emojis/optimistic-emoji.svg
38	5	Confident	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	https://cdn.upchieve.org/site-images/emojis/confident-emoji.svg
44	2	Sorta but not really	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.142763+00	https://cdn.upchieve.org/site-images/star.svg
40	2	A little	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.123956+00	\N
41	3	A medium amount	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.123956+00	\N
42	4	Really well	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.123956+00	\N
62	5	Almost perfectly	2024-08-28 00:28:44.123956+00	2024-08-28 00:28:44.123956+00	\N
33	3	I'm finishing this up	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.123956+00	\N
34	4	I've completed this	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.123956+00	\N
64	0	No	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	\N
65	0	I didn't know topic	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	\N
66	0	Wrong subject	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	\N
67	0	Student participation	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	\N
68	0	Other	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	\N
70	0	Answer US History text questions	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	\N
71	0	Develop a thesis statement or essay topic	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	\N
72	0	Student shared their email, last name, or other personally identifiable information	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	\N
73	0	Student is in severe emotional distress and/or unsafe	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	\N
74	0	Student was pressuring me to do their work for them	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	\N
75	0	Student was working on a quiz or exam	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	\N
76	0	Student was mean or inappropriate	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	\N
77	0	Student made me feel uncomfortable	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	\N
78	0	Other (please provide details below)	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	\N
79	0	Your thoughts	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	\N
45	3	I guess so	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.142763+00	https://cdn.upchieve.org/site-images/star.svg
46	4	I'm def closer to my goal	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.142763+00	https://cdn.upchieve.org/site-images/star.svg
47	5	GOAL ACHIEVED	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.142763+00	https://cdn.upchieve.org/site-images/star.svg
48	3	Somewhat	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.142763+00	https://cdn.upchieve.org/site-images/star.svg
49	4	Mostly	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.142763+00	https://cdn.upchieve.org/site-images/star.svg
51	5	A lot	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.142763+00	https://cdn.upchieve.org/site-images/star.svg
69	1	Not at all	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.142763+00	https://cdn.upchieve.org/site-images/star.svg
80	0	Pick classes	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	\N
81	0	Choose extracurricular activities	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	\N
82	0	Find free summer programs	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	\N
83	0	Determine preferences	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	\N
84	0	Research colleges	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	\N
85	0	Balance your list	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	\N
86	0	Overview of financial aid	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	\N
87	0	Research scholarships	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	\N
88	0	Complete forms	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	\N
89	0	Understand aid letters	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	\N
90	0	Brainstorm an essay topic	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	\N
91	0	Gather information or research	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	\N
92	1	Like	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	https://cdn.upchieve.org/site-images/thumbs-up.svg
93	0	Dislike	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	https://cdn.upchieve.org/site-images/thumbs-down.svg
94	0	Score's too high	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	\N
95	0	Score's too low	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	\N
96	0	My coach was bad	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	\N
97	0	What you told me to do is not helpful	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	\N
98	0	These aren't the concepts I'm studying	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	\N
99	0	I'm not sure / Prefer not to answer	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
100	0	A's	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
101	0	A's and B's	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
102	0	B's	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
103	0	B's and C's	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
104	0	C's	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
105	0	C's and D's	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
106	0	D's	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
107	0	D's and below	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
108	0	Math	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
109	0	English	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
110	0	Science	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
111	0	Social Studies	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
112	0	Foreign Language	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
113	0	American Indian / Alaska Native	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
114	0	Asian	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
115	0	Black or African American	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
116	0	Hispanic or Latinx	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
117	0	Native Hawaiian / Pacific Islander	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
118	0	Middle Eastern or North African	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
119	0	White	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
120	0	Prefer not to answer	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	\N
121	0	A/A+	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	\N
122	0	A-	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	\N
123	0	B+	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	\N
124	0	B	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	\N
125	0	B-	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	\N
126	0	C+	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	\N
127	0	C	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	\N
128	0	C-	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	\N
129	0	D	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	\N
130	0	F	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	\N
\.


--
-- Data for Name: surveys; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.surveys (id, name, created_at, updated_at, role_id, reward_amount) FROM stdin;
1	STEM Pre-Session Survey	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.141444+00	1	\N
2	Humanities Essays Pre-Session Survey	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.141444+00	1	\N
3	Reading Pre-Session Survey	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.141444+00	1	\N
4	College Planning Pre-Session Survey	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.141444+00	1	\N
5	College Essays Pre-Session Survey	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.141444+00	1	\N
6	College Applications Pre-Session Survey	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.141444+00	1	\N
7	SAT Prep Pre-Session Survey	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.141444+00	1	\N
8	Student Post-Session Survey	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.141444+00	1	\N
12	U.S. History Pre-Session Survey	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.141444+00	1	\N
9	General Volunteer Post-Session Survey	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.141444+00	2	\N
10	SAT Prep Volunteer Post-Session Survey	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.141444+00	2	\N
11	College Counseling Volunteer Post-Session Survey	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.141444+00	2	\N
13	College Prep Pre-Session Survey	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	1	\N
14	College List Pre-Session Survey	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	1	\N
15	College Apps Pre-Session Survey	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	1	\N
16	Application Essays Pre-Session Survey	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	1	\N
17	Financial Aid Pre-Session Survey	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	1	\N
18	Essay Planning Pre-Session Survey	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	1	\N
19	Essay Feedback Pre-Session Survey	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	1	\N
20	Progress Report Rating Survey	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	1	\N
21	Impact Study Survey 1.0	2024-12-19 07:33:43.228852+00	2024-12-19 07:33:43.228852+00	1	10
22	Student Post-Session Reflection Survey	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	1	\N
23	Student Post-Session Reflection and Core Survey	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	1	\N
24	Student Post-Session Survey Academics 1.0	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	1	\N
25	Student Post-Session Survey College Counseling 1.0	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	1	\N
26	STEM Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
27	Humanities Essays Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
28	Reading Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
29	College Planning Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
30	College Essays Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
31	College Applications Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
32	SAT Prep Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
33	U.S. History Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
34	College Prep Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
35	College List Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
36	College Apps Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
37	Application Essays Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
38	Financial Aid Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
39	Essay Planning Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
40	Essay Feedback Pre-Session Survey 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
41	Student Post-Session Survey College Counseling 1.1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	1	\N
\.


--
-- Data for Name: surveys_survey_questions; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.surveys_survey_questions (id, survey_id, survey_question_id, display_priority, created_at, updated_at) FROM stdin;
1	1	1	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
2	2	1	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
3	3	1	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
4	4	1	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
5	5	1	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
6	6	1	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
7	7	1	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
8	4	2	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
9	5	2	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
10	6	2	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
11	4	3	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
12	5	3	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
13	6	3	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
14	1	4	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
15	2	4	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
16	3	4	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
17	7	4	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
18	1	5	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
19	2	5	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
20	3	5	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00
22	8	6	10	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00
23	8	7	20	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00
24	8	8	30	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00
25	8	9	40	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00
26	8	10	50	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00
27	8	11	60	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00
21	7	12	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.123956+00
28	9	13	10	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00
29	10	13	10	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00
38	12	1	10	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00
39	12	4	20	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00
40	12	5	30	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00
41	11	13	10	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00
43	11	16	30	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00
36	9	19	70	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00
37	10	19	70	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00
45	11	19	70	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00
32	9	17	40	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00
33	10	17	40	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00
44	11	17	40	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00
30	9	14	30	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00
31	10	15	30	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00
34	9	7	20	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00
35	10	7	20	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00
42	11	7	20	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00
46	9	18	50	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00
47	10	18	50	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00
48	11	18	50	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00
49	13	1	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
50	14	1	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
51	15	1	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
52	16	1	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
53	17	1	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
54	13	2	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
55	14	2	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
56	15	2	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
57	16	2	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
58	17	2	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
59	13	3	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
60	14	3	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
61	15	3	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
62	16	3	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
63	17	3	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00
64	18	1	10	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00
65	19	1	10	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00
66	18	4	20	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00
67	19	4	20	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00
68	18	5	30	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00
69	19	5	30	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00
70	20	20	10	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00
71	20	21	20	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00
72	20	22	30	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00
77	21	27	40	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00
78	21	28	50	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00
79	21	29	60	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00
80	21	30	70	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00
81	21	31	80	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00
82	21	32	10	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00
83	21	33	20	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00
84	21	34	30	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00
85	21	35	100	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00
86	21	36	110	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00
87	21	37	120	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00
88	21	38	130	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00
89	21	39	90	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00
90	23	7	20	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
91	23	9	80	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
92	23	10	90	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
93	23	11	100	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
94	23	6	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
95	23	8	30	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
96	23	40	60	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
97	22	40	30	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
98	23	41	50	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
99	22	41	20	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
100	23	42	40	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
101	22	42	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
102	23	43	70	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
103	22	43	40	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00
104	25	7	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
105	24	7	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
106	25	11	80	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
107	24	11	70	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
108	25	6	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
109	24	6	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
110	25	8	30	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
111	24	8	30	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
112	24	42	40	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
113	25	44	40	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
114	24	44	50	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
115	24	45	60	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
116	25	46	50	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
117	25	47	60	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
118	25	48	70	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00
119	26	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
120	26	4	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
121	26	5	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
122	27	4	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
123	27	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
124	27	5	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
125	28	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
126	28	4	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
127	28	5	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
128	29	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
129	29	3	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
130	29	2	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
131	30	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
132	30	3	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
133	30	2	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
134	31	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
135	31	3	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
136	31	2	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
137	32	4	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
138	32	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
139	32	12	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
140	33	4	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
141	33	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
142	33	5	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
143	34	2	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
144	34	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
145	34	3	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
146	35	2	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
147	35	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
148	35	3	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
149	36	3	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
150	36	2	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
151	36	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
152	37	2	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
153	37	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
154	37	3	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
155	38	3	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
156	38	2	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
157	38	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
158	39	5	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
159	39	4	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
160	39	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
161	40	1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
162	40	4	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
163	40	5	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
164	41	47	60	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
165	41	11	80	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
166	41	6	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
167	41	8	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
168	41	44	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
169	41	46	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
170	41	7	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
171	26	49	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
172	26	45	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
173	26	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
174	27	49	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
175	27	45	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
176	27	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
177	28	49	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
178	28	45	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
179	28	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
180	29	46	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
181	29	47	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
182	29	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
183	30	46	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
184	30	47	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
185	30	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
186	31	46	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
187	31	47	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
188	31	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
189	32	49	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
190	32	45	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
191	32	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
192	33	49	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
193	33	45	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
194	33	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
195	34	46	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
196	34	47	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
197	34	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
198	35	46	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
199	35	47	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
200	35	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
201	36	46	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
202	36	47	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
203	36	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
204	37	46	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
205	37	47	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
206	37	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
207	38	46	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
208	38	47	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
209	38	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
210	39	49	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
211	39	45	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
212	39	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
213	40	49	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
214	40	45	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
215	40	44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00
\.


--
-- Data for Name: survey_questions_response_choices; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.survey_questions_response_choices (response_choice_id, display_priority, created_at, updated_at, surveys_survey_question_id) FROM stdin;
1	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	1
7	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	2
12	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	3
15	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	4
20	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	5
22	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	6
27	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	7
31	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	8
31	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	9
31	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	10
35	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	11
35	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	12
35	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	13
35	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	18
35	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	19
35	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	20
35	10	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	21
2	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	1
8	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	2
13	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	3
16	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	4
21	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	5
23	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	6
29	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	7
36	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	11
36	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	12
36	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	13
40	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	14
40	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	15
40	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	16
40	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	17
36	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	18
36	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	19
36	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	20
36	20	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	21
3	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	1
9	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	2
14	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	3
17	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	4
10	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	5
24	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	6
28	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	7
33	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	8
33	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	9
33	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	10
41	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	14
41	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	15
41	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	16
41	30	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	17
4	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	1
10	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	2
18	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	4
11	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	5
25	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	6
4	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	7
42	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	14
42	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	15
42	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	16
42	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	17
5	50	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	1
11	50	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	2
19	50	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	4
26	50	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	6
30	50	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.102706+00	7
44	20	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	22
45	30	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	22
46	40	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	22
47	50	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	22
52	10	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	23
53	20	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	23
54	30	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	23
55	40	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	23
56	50	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	23
58	10	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	24
59	20	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	24
44	20	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	25
48	30	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	25
49	40	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	25
50	50	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	25
44	20	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	26
48	30	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	26
49	40	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	26
51	50	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	26
60	60	2024-08-28 00:28:44.121198+00	2024-08-28 00:28:44.121198+00	1
61	30	2024-08-28 00:28:44.122444+00	2024-08-28 00:28:44.122444+00	11
61	30	2024-08-28 00:28:44.122444+00	2024-08-28 00:28:44.122444+00	12
61	30	2024-08-28 00:28:44.122444+00	2024-08-28 00:28:44.122444+00	13
61	30	2024-08-28 00:28:44.122444+00	2024-08-28 00:28:44.122444+00	18
61	30	2024-08-28 00:28:44.122444+00	2024-08-28 00:28:44.122444+00	19
61	30	2024-08-28 00:28:44.122444+00	2024-08-28 00:28:44.122444+00	20
61	30	2024-08-28 00:28:44.122444+00	2024-08-28 00:28:44.122444+00	21
37	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	11
37	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	12
37	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	13
37	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	18
37	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	19
37	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	20
37	40	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	21
38	50	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	11
38	50	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	12
38	50	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	13
38	50	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	18
38	50	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	19
38	50	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	20
38	50	2024-08-28 00:28:44.102706+00	2024-08-28 00:28:44.122444+00	21
62	50	2024-08-28 00:28:44.123956+00	2024-08-28 00:28:44.123956+00	14
62	50	2024-08-28 00:28:44.123956+00	2024-08-28 00:28:44.123956+00	15
62	50	2024-08-28 00:28:44.123956+00	2024-08-28 00:28:44.123956+00	16
62	50	2024-08-28 00:28:44.123956+00	2024-08-28 00:28:44.123956+00	17
32	20	2024-08-28 00:28:44.123956+00	2024-08-28 00:28:44.123956+00	8
32	20	2024-08-28 00:28:44.123956+00	2024-08-28 00:28:44.123956+00	9
32	20	2024-08-28 00:28:44.123956+00	2024-08-28 00:28:44.123956+00	10
34	40	2024-08-28 00:28:44.123956+00	2024-08-28 00:28:44.123956+00	8
34	40	2024-08-28 00:28:44.123956+00	2024-08-28 00:28:44.123956+00	9
34	40	2024-08-28 00:28:44.123956+00	2024-08-28 00:28:44.123956+00	10
44	20	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	28
44	20	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	29
48	30	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	28
48	30	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	29
49	40	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	28
49	40	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	29
51	50	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	28
51	50	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	29
55	20	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	34
55	20	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	35
58	10	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	32
58	10	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	33
61	30	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	30
35	10	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	30
36	20	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	30
37	40	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	30
38	50	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	30
64	20	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	32
64	20	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	33
65	30	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	34
65	30	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	35
66	40	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	34
66	40	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	35
67	50	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	34
67	50	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	35
3	30	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	38
4	20	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	38
30	50	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	38
60	60	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	38
61	30	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	40
35	10	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	40
36	20	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	40
37	40	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	40
38	50	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	40
40	20	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	39
41	30	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	39
42	40	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	39
62	50	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	39
68	40	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	3
68	50	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	5
68	60	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	2
68	60	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	4
68	60	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	6
68	60	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	7
68	60	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	23
68	60	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	34
68	60	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	35
68	70	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	1
68	70	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	38
69	10	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	14
69	10	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	15
69	10	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	16
69	10	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	17
69	10	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	22
69	10	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	25
69	10	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	26
69	10	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	28
69	10	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	29
69	10	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	39
70	10	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	38
71	40	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	38
69	10	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	41
44	20	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	41
48	30	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	41
49	40	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	41
51	50	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	41
55	20	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	42
65	30	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	42
66	40	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	42
67	50	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	42
68	60	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	42
35	10	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	43
36	20	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	43
61	30	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	43
37	40	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	43
38	50	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	43
58	10	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	44
64	20	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	44
61	30	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	31
35	10	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	31
36	20	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	31
37	40	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	31
38	50	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	31
72	10	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	46
72	10	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	47
72	10	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	48
73	20	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	46
73	20	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	47
73	20	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	48
74	30	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	46
74	30	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	47
74	30	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	48
75	40	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	46
75	40	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	47
75	40	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	48
76	50	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	46
76	50	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	47
76	50	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	48
77	60	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	46
77	60	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	47
77	60	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	48
78	70	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	46
78	70	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	47
78	70	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	48
79	10	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	27
79	10	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	36
79	10	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	37
79	10	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	45
15	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	49
83	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	50
22	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	51
20	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	52
86	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	53
31	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	54
31	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	55
31	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	56
31	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	57
31	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	58
35	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	59
35	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	60
35	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	61
35	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	62
35	10	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	63
80	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	49
84	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	50
23	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	51
21	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	52
87	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	53
32	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	54
32	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	55
32	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	56
32	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	57
32	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	58
36	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	59
36	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	60
36	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	61
36	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	62
36	20	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	63
81	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	49
85	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	50
24	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	51
10	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	52
88	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	53
33	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	54
33	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	55
33	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	56
33	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	57
33	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	58
61	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	59
61	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	60
61	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	61
61	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	62
61	30	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	63
82	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	49
68	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	50
25	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	51
68	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	51
11	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	52
89	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	53
34	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	54
34	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	55
34	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	56
34	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	57
34	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	58
37	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	59
37	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	60
37	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	61
37	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	62
37	40	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	63
17	50	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	49
68	50	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	52
68	50	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	53
38	50	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	59
38	50	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	60
38	50	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	61
38	50	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	62
38	50	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	63
68	60	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	49
8	30	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	64
10	10	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	65
11	20	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	65
21	40	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	64
61	30	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	68
61	30	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	69
35	10	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	68
35	10	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	69
36	20	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	68
36	20	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	69
37	40	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	68
37	40	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	69
38	50	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	68
38	50	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	69
40	20	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	66
40	20	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	67
41	30	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	66
41	30	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	67
42	40	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	66
42	40	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	67
62	50	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	66
62	50	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	67
68	30	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	65
68	50	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	64
69	10	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	66
69	10	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	67
90	10	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	64
91	20	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	64
92	10	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	70
93	20	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	70
94	10	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	71
95	20	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	71
96	30	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	71
97	40	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	71
98	50	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	71
68	60	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	71
68	10	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	72
58	10	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	85
58	10	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	86
58	10	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	87
58	10	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	88
64	20	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	85
64	20	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	86
64	20	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	87
64	20	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	88
68	60	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	84
99	30	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	85
99	30	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	86
99	30	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	87
99	30	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	88
100	10	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	82
101	20	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	82
102	30	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	82
103	40	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	82
104	50	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	82
105	60	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	82
106	70	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	82
107	80	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	82
108	10	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	84
109	20	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	84
110	30	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	84
111	40	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	84
112	50	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	84
113	10	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	89
114	20	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	89
115	30	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	89
116	40	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	89
117	50	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	89
118	60	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	89
119	70	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	89
120	80	2025-01-30 14:41:17.912923+00	2025-01-30 14:41:17.912923+00	89
121	10	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	83
122	20	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	83
123	30	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	83
124	40	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	83
125	50	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	83
126	60	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	83
127	70	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	83
128	80	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	83
129	90	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	83
130	100	2025-01-30 18:43:42.859562+00	2025-01-30 18:43:42.859562+00	83
50	50	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	101
50	50	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	100
50	50	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	99
50	50	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	98
50	50	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	97
50	50	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	96
40	20	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	101
40	20	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	100
40	20	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	99
40	20	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	98
40	20	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	97
40	20	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	96
79	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	103
79	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	102
48	30	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	101
48	30	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	100
48	30	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	99
48	30	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	98
48	30	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	97
48	30	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	96
49	40	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	101
49	40	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	100
49	40	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	99
49	40	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	98
49	40	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	97
49	40	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	96
69	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	101
69	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	100
69	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	99
69	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	98
69	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	97
69	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	96
50	50	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	91
52	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	90
53	20	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	90
54	30	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	90
55	40	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	90
56	50	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	90
58	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	95
59	20	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	95
44	20	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	94
44	20	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	92
44	20	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	91
68	60	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	90
79	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	93
45	30	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	94
46	40	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	94
47	50	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	94
48	30	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	92
48	30	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	91
49	40	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	92
49	40	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	91
51	50	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	92
69	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	94
69	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	92
69	10	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	91
44	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	108
45	30	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	108
46	40	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	108
47	50	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	108
69	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	108
44	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	109
45	30	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	109
46	40	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	109
47	50	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	109
69	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	109
52	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	104
53	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	104
54	30	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	104
55	40	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	104
56	50	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	104
68	60	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	104
52	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	105
53	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	105
54	30	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	105
55	40	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	105
56	50	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	105
68	60	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	105
58	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	110
59	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	110
58	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	111
59	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	111
50	50	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	112
40	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	112
48	30	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	112
49	40	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	112
69	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	112
44	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	113
48	30	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	113
49	40	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	113
51	50	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	113
69	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	113
44	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	114
48	30	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	114
49	40	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	114
51	50	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	114
69	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	114
44	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	115
48	30	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	115
49	40	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	115
51	50	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	115
69	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	115
44	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	116
48	30	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	116
49	40	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	116
51	50	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	116
69	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	116
44	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	117
48	30	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	117
49	40	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	117
51	50	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	117
69	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	117
44	20	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	118
48	30	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	118
49	40	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	118
51	50	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	118
69	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	118
79	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	106
79	10	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	107
1	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	119
7	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	123
12	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	125
15	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	128
20	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	131
22	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	134
27	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	138
31	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	130
31	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	133
31	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	136
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	129
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	132
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	135
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	121
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	124
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	127
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	139
2	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	119
8	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	123
13	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	125
16	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	128
21	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	131
23	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	134
29	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	138
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	129
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	132
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	135
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	120
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	122
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	126
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	137
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	121
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	124
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	127
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	139
3	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	119
9	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	123
14	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	125
17	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	128
10	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	131
24	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	134
28	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	138
33	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	130
33	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	133
33	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	136
41	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	120
41	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	122
41	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	126
41	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	137
4	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	119
10	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	123
18	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	128
11	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	131
25	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	134
4	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	138
42	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	120
42	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	122
42	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	126
42	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	137
5	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	119
11	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	123
19	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	128
26	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	134
30	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	138
60	60	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	119
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	129
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	132
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	135
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	121
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	124
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	127
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	139
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	129
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	132
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	135
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	121
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	124
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	127
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	139
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	129
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	132
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	135
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	121
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	124
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	127
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	139
62	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	120
62	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	122
62	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	126
62	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	137
32	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	130
32	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	133
32	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	136
34	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	130
34	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	133
34	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	136
3	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	141
4	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	141
30	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	141
60	60	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	141
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	142
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	142
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	142
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	142
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	142
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	140
41	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	140
42	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	140
62	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	140
68	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	125
68	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	131
68	60	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	123
68	60	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	128
68	60	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	134
68	60	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	138
68	70	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	119
68	70	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	141
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	120
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	122
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	126
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	137
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	140
70	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	141
71	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	141
15	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	144
83	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	147
22	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	151
20	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	153
86	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	157
31	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	143
31	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	146
31	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	150
31	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	152
31	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	156
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	145
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	148
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	149
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	154
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	155
80	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	144
84	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	147
23	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	151
21	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	153
87	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	157
32	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	143
32	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	146
32	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	150
32	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	152
32	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	156
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	145
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	148
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	149
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	154
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	155
81	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	144
85	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	147
24	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	151
10	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	153
88	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	157
33	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	143
33	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	146
33	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	150
33	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	152
33	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	156
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	145
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	148
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	149
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	154
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	155
82	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	144
68	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	147
25	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	151
68	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	151
11	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	153
89	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	157
34	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	143
34	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	146
34	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	150
34	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	152
34	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	156
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	145
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	148
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	149
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	154
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	155
17	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	144
68	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	153
68	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	157
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	145
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	148
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	149
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	154
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	155
68	60	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	144
8	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	160
10	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	161
11	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	161
21	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	160
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	158
61	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	163
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	158
35	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	163
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	158
36	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	163
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	158
37	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	163
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	158
38	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	163
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	159
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	162
41	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	159
41	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	162
42	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	159
42	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	162
62	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	159
62	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	162
68	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	161
68	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	160
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	159
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	162
90	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	160
91	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	160
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	166
45	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	166
46	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	166
47	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	166
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	166
52	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	170
53	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	170
54	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	170
55	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	170
56	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	170
68	60	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	170
58	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	167
59	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	167
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	168
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	168
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	168
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	168
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	168
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	169
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	169
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	169
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	169
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	169
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	164
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	164
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	164
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	164
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	164
79	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	165
50	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	213
50	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	210
50	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	192
50	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	189
50	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	177
50	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	174
50	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	171
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	214
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	215
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	211
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	212
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	207
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	208
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	209
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	204
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	205
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	206
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	201
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	202
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	203
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	198
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	199
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	200
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	195
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	196
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	197
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	193
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	194
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	190
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	191
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	186
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	187
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	188
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	183
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	184
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	185
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	180
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	181
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	182
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	178
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	179
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	175
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	176
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	172
44	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	173
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	213
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	210
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	192
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	189
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	177
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	174
40	20	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	171
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	214
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	215
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	211
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	212
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	207
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	208
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	209
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	204
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	205
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	206
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	201
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	202
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	203
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	198
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	199
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	200
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	195
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	196
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	197
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	193
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	194
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	190
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	191
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	186
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	187
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	188
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	183
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	184
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	185
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	180
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	181
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	182
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	178
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	179
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	175
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	176
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	172
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	173
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	213
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	210
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	192
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	189
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	177
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	174
48	30	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	171
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	214
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	215
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	211
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	212
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	207
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	208
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	209
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	204
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	205
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	206
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	201
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	202
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	203
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	198
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	199
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	200
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	195
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	196
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	197
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	193
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	194
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	190
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	191
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	186
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	187
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	188
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	183
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	184
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	185
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	180
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	181
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	182
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	178
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	179
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	175
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	176
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	172
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	173
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	213
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	210
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	192
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	189
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	177
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	174
49	40	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	171
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	214
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	215
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	211
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	212
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	207
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	208
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	209
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	204
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	205
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	206
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	201
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	202
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	203
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	198
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	199
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	200
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	195
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	196
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	197
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	193
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	194
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	190
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	191
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	186
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	187
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	188
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	183
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	184
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	185
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	180
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	181
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	182
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	178
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	179
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	175
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	176
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	172
51	50	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	173
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	214
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	215
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	211
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	212
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	207
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	208
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	209
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	204
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	205
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	206
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	201
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	202
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	203
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	198
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	199
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	200
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	195
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	196
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	197
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	193
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	194
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	190
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	191
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	186
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	187
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	188
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	183
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	184
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	185
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	180
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	181
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	182
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	178
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	179
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	175
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	176
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	172
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	173
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	213
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	210
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	192
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	189
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	177
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	174
69	10	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	171
\.


--
-- Data for Name: survey_types; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.survey_types (id, name, created_at, updated_at) FROM stdin;
1	presession	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00
2	postsession	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00
4	progress-report	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00
5	impact-study	2024-12-19 07:33:43.228852+00	2024-12-19 07:33:43.228852+00
\.


--
-- Data for Name: surveys_context; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.surveys_context (survey_id, subject_id, survey_type_id, created_at, updated_at, id) FROM stdin;
1	1	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	1
1	2	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	2
1	3	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	3
1	4	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	4
1	5	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	5
1	6	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	6
1	7	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	7
1	8	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	8
1	9	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	9
1	10	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	10
1	11	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	11
1	12	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	12
1	13	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	13
1	14	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	14
1	21	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	15
1	22	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	16
1	23	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	17
1	24	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	18
2	20	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	19
3	25	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	20
4	18	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	21
6	19	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	22
7	15	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	23
7	16	1	2024-08-28 00:28:44.114521+00	2024-08-28 00:28:44.114521+00	24
8	1	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	25
8	2	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	26
8	3	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	27
8	4	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	28
8	5	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	29
8	6	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	30
8	7	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	31
8	8	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	32
8	9	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	33
8	10	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	34
8	11	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	35
8	12	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	36
8	13	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	37
8	14	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	38
8	15	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	39
8	16	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	40
8	17	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	41
8	18	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	42
8	19	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	43
8	20	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	44
8	21	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	45
8	22	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	46
8	23	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	47
8	24	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	48
8	25	2	2024-08-28 00:28:44.117528+00	2024-08-28 00:28:44.117528+00	49
5	17	1	2024-08-28 00:28:44.123956+00	2024-08-28 00:28:44.123956+00	50
9	1	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	51
9	2	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	52
9	3	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	53
9	4	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	54
9	5	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	55
9	6	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	56
9	7	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	57
9	8	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	58
9	9	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	59
9	10	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	60
9	11	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	61
9	12	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	62
9	13	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	63
9	14	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	64
9	20	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	65
9	21	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	66
9	22	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	67
9	23	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	68
9	24	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	69
9	25	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	70
10	15	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	71
10	16	2	2024-08-28 00:28:44.126016+00	2024-08-28 00:28:44.126016+00	72
12	26	1	2024-08-28 00:28:44.129508+00	2024-08-28 00:28:44.129508+00	73
8	26	2	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	74
9	26	2	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	75
11	17	2	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	76
11	18	2	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	77
11	19	2	2024-08-28 00:28:44.135646+00	2024-08-28 00:28:44.135646+00	78
13	27	1	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	79
14	28	1	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	80
15	29	1	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	81
16	30	1	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	82
17	31	1	2024-08-28 00:28:44.148169+00	2024-08-28 00:28:44.148169+00	83
8	27	2	2024-08-28 00:28:44.155295+00	2024-08-28 00:28:44.155295+00	84
8	28	2	2024-08-28 00:28:44.155295+00	2024-08-28 00:28:44.155295+00	85
8	29	2	2024-08-28 00:28:44.155295+00	2024-08-28 00:28:44.155295+00	86
8	30	2	2024-08-28 00:28:44.155295+00	2024-08-28 00:28:44.155295+00	87
8	31	2	2024-08-28 00:28:44.155295+00	2024-08-28 00:28:44.155295+00	88
11	27	2	2024-08-28 00:28:44.155295+00	2024-08-28 00:28:44.155295+00	89
11	28	2	2024-08-28 00:28:44.155295+00	2024-08-28 00:28:44.155295+00	90
11	29	2	2024-08-28 00:28:44.155295+00	2024-08-28 00:28:44.155295+00	91
11	30	2	2024-08-28 00:28:44.155295+00	2024-08-28 00:28:44.155295+00	92
11	31	2	2024-08-28 00:28:44.155295+00	2024-08-28 00:28:44.155295+00	93
8	32	2	2024-08-28 00:28:44.157676+00	2024-08-28 00:28:44.157676+00	94
8	33	2	2024-08-28 00:28:44.157676+00	2024-08-28 00:28:44.157676+00	95
9	32	2	2024-08-28 00:28:44.157676+00	2024-08-28 00:28:44.157676+00	96
9	33	2	2024-08-28 00:28:44.157676+00	2024-08-28 00:28:44.157676+00	97
18	32	1	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	98
19	33	1	2024-08-28 00:28:44.159246+00	2024-08-28 00:28:44.159246+00	99
20	\N	4	2024-08-28 00:28:44.176491+00	2024-08-28 00:28:44.176491+00	100
21	\N	5	2024-12-19 07:33:43.228852+00	2024-12-19 07:33:43.228852+00	101
22	1	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	102
23	1	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	103
22	2	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	104
23	2	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	105
22	3	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	106
23	3	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	107
22	4	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	108
23	4	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	109
22	5	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	110
23	5	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	111
22	6	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	112
23	6	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	113
22	7	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	114
23	7	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	115
22	9	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	116
23	9	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	117
22	10	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	118
23	10	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	119
22	11	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	120
23	11	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	121
22	12	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	122
23	12	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	123
22	14	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	124
23	14	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	125
22	15	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	126
23	15	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	127
22	16	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	128
23	16	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	129
22	17	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	130
23	17	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	131
22	18	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	132
23	18	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	133
22	19	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	134
23	19	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	135
22	21	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	136
23	21	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	137
22	22	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	138
23	22	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	139
22	23	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	140
23	23	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	141
22	24	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	142
23	24	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	143
22	25	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	144
23	25	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	145
22	20	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	146
23	20	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	147
22	8	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	148
23	8	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	149
22	13	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	150
23	13	2	2026-05-13 18:00:23.391782+00	2026-05-13 18:00:23.391782+00	151
24	1	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	152
24	2	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	153
24	3	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	154
24	4	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	155
24	5	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	156
24	6	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	157
24	7	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	158
24	9	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	159
24	10	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	160
24	11	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	161
24	12	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	162
24	14	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	163
24	15	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	164
24	16	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	165
25	17	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	166
25	18	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	167
25	19	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	168
24	21	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	169
24	22	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	170
24	23	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	171
24	24	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	172
24	26	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	173
24	25	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	174
24	20	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	175
24	8	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	176
24	13	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	177
25	27	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	178
25	28	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	179
25	29	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	180
25	30	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	181
25	31	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	182
24	32	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	183
24	33	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	184
24	34	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	185
24	35	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	186
24	36	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	187
24	37	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	188
24	38	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	189
24	39	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	190
24	40	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	191
24	41	2	2026-11-24 21:22:43.365112+00	2026-11-24 21:22:43.365112+00	192
26	1	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	193
26	2	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	194
26	3	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	195
26	4	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	196
26	5	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	197
26	6	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	198
26	7	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	199
26	8	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	200
26	9	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	201
26	10	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	202
26	11	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	203
26	12	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	204
26	13	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	205
26	14	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	206
26	21	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	207
26	22	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	208
26	23	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	209
26	24	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	210
27	20	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	211
28	25	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	212
29	18	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	213
30	17	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	214
31	19	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	215
32	15	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	216
32	16	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	217
33	26	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	218
34	27	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	219
35	28	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	220
36	29	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	221
37	30	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	222
38	31	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	223
39	32	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	224
40	33	1	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	225
41	17	2	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	226
41	18	2	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	227
41	19	2	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	228
41	27	2	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	229
41	28	2	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	230
41	29	2	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	231
41	30	2	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	232
41	31	2	2026-11-24 21:22:43.377952+00	2026-11-24 21:22:43.377952+00	233
\.


--
-- Data for Name: text_moderation_patterns; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.text_moderation_patterns (id, regex, flags, rules, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: totp; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.totp (user_id, secret, verified, last_used_counter, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: training_courses; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.training_courses (id, name, created_at, updated_at, display_name) FROM stdin;
1	upchieve101	2024-08-28 00:28:43.735425+00	2025-12-12 07:03:44.164213+00	Intro to UPchieve
2	upchieveTraining	2025-08-18 21:59:53.708917+00	2025-12-12 07:03:44.164213+00	Intro to UPchieve
\.


--
-- Data for Name: tutor_bot_conversations; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.tutor_bot_conversations (id, user_id, session_id, created_at, updated_at, subject_id) FROM stdin;
\.


--
-- Data for Name: tutor_bot_conversation_messages; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.tutor_bot_conversation_messages (tutor_bot_conversation_id, user_id, sender_user_type, message, created_at) FROM stdin;
\.


--
-- Data for Name: tutor_bot_session_messages; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.tutor_bot_session_messages (id, session_id, message, tutor_bot_session_user_type, created_at) FROM stdin;
\.


--
-- Data for Name: user_actions; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.user_actions (id, user_id, session_id, action_type, action, ip_address_id, device, browser, browser_version, operating_system, operating_system_version, quiz_subcategory, quiz_category, created_at, updated_at, mongo_id, reference_email, volunteer_id, ban_reason, clientuuid) FROM stdin;
2	019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	\N	ACCOUNT	CREATED	2	\N	\N	\N	\N	\N	\N	\N	2026-05-18 21:28:37.66987+00	2026-05-18 21:28:37.66987+00	\N	\N	\N	\N	\N
3	019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	\N	ACCOUNT	ACTIVE_ON_SITE	2	\N	\N	\N	\N	\N	\N	\N	2026-05-18 21:28:37.944122+00	2026-05-18 21:28:37.944122+00	\N	\N	\N	\N	78016c21-3403-490d-987b-3d00497ce876
4	019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	\N	ACCOUNT	PASSIVE_ON_SITE	2	\N	\N	\N	\N	\N	\N	\N	2026-05-18 21:33:25.708165+00	2026-05-18 21:33:25.708165+00	\N	\N	\N	\N	78016c21-3403-490d-987b-3d00497ce876
5	019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	\N	ACCOUNT	ACTIVE_ON_SITE	2	\N	\N	\N	\N	\N	\N	\N	2026-05-18 21:36:48.350113+00	2026-05-18 21:36:48.350113+00	\N	\N	\N	\N	78016c21-3403-490d-987b-3d00497ce876
6	019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	\N	ACCOUNT	INACTIVE_ON_SITE	\N	\N	\N	\N	\N	\N	\N	\N	2026-05-18 21:36:50.807014+00	2026-05-18 21:36:50.807014+00	\N	\N	\N	\N	78016c21-3403-490d-987b-3d00497ce876
7	019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	\N	ACCOUNT	ACTIVE_ON_SITE	2	\N	\N	\N	\N	\N	\N	\N	2026-05-18 21:38:41.131792+00	2026-05-18 21:38:41.131792+00	\N	\N	\N	\N	82649072-9b17-4111-8389-84aa595753be
8	019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	\N	ACCOUNT	INACTIVE_ON_SITE	\N	\N	\N	\N	\N	\N	\N	\N	2026-05-18 21:38:48.497686+00	2026-05-18 21:38:48.497686+00	\N	\N	\N	\N	82649072-9b17-4111-8389-84aa595753be
9	019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	\N	ACCOUNT	ACTIVE_ON_SITE	2	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:04:10.744901+00	2026-05-29 18:04:10.744901+00	\N	\N	\N	\N	c895c8d7-59b9-48b5-b4c0-517f3453a11f
10	019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	\N	ACCOUNT	INACTIVE_ON_SITE	\N	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:04:14.124847+00	2026-05-29 18:04:14.124847+00	\N	\N	\N	\N	c895c8d7-59b9-48b5-b4c0-517f3453a11f
11	01919662-885c-d39a-1749-5aaf18cf5d3b	\N	ACCOUNT	LOGGED IN	2	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:04:22.018287+00	2026-05-29 18:04:22.018287+00	\N	\N	\N	\N	\N
12	01919662-885c-d39a-1749-5aaf18cf5d3b	\N	ACCOUNT	ACTIVE_ON_SITE	2	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:04:22.330699+00	2026-05-29 18:04:22.330699+00	\N	\N	\N	\N	c895c8d7-59b9-48b5-b4c0-517f3453a11f
13	01919662-885c-d39a-1749-5aaf18cf5d3b	\N	ACCOUNT	INACTIVE_ON_SITE	\N	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:04:24.4355+00	2026-05-29 18:04:24.4355+00	\N	\N	\N	\N	c895c8d7-59b9-48b5-b4c0-517f3453a11f
14	01919662-885c-d39a-1749-5aaf18cf5d3b	\N	ACCOUNT	ACTIVE_ON_SITE	2	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:04:27.888415+00	2026-05-29 18:04:27.888415+00	\N	\N	\N	\N	c895c8d7-59b9-48b5-b4c0-517f3453a11f
15	01919662-885c-d39a-1749-5aaf18cf5d3b	\N	ACCOUNT	INACTIVE_ON_SITE	\N	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:04:32.690149+00	2026-05-29 18:04:32.690149+00	\N	\N	\N	\N	c895c8d7-59b9-48b5-b4c0-517f3453a11f
16	01919662-885c-2fca-264b-9558f5b20fe4	\N	ACCOUNT	LOGGED IN	2	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:04:41.107687+00	2026-05-29 18:04:41.107687+00	\N	\N	\N	\N	\N
17	01919662-885c-2fca-264b-9558f5b20fe4	\N	ACCOUNT	ACTIVE_ON_SITE	2	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:04:41.393866+00	2026-05-29 18:04:41.393866+00	\N	\N	\N	\N	c895c8d7-59b9-48b5-b4c0-517f3453a11f
18	01919662-885c-2fca-264b-9558f5b20fe4	\N	ACCOUNT	INACTIVE_ON_SITE	\N	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:05:00.383629+00	2026-05-29 18:05:00.383629+00	\N	\N	\N	\N	c895c8d7-59b9-48b5-b4c0-517f3453a11f
19	01919662-885c-2fca-264b-9558f5b20fe4	\N	ACCOUNT	ACTIVE_ON_SITE	2	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:05:02.69453+00	2026-05-29 18:05:02.69453+00	\N	\N	\N	\N	c895c8d7-59b9-48b5-b4c0-517f3453a11f
20	01919662-885c-2fca-264b-9558f5b20fe4	\N	ACCOUNT	INACTIVE_ON_SITE	\N	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:05:31.452817+00	2026-05-29 18:05:31.452817+00	\N	\N	\N	\N	c895c8d7-59b9-48b5-b4c0-517f3453a11f
21	01919662-885c-2fca-264b-9558f5b20fe4	\N	ACCOUNT	ACTIVE_ON_SITE	2	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:05:33.765781+00	2026-05-29 18:05:33.765781+00	\N	\N	\N	\N	c895c8d7-59b9-48b5-b4c0-517f3453a11f
22	01919662-885c-2fca-264b-9558f5b20fe4	\N	ACCOUNT	ACTIVE_ON_SITE	2	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:08:48.809737+00	2026-05-29 18:08:48.809737+00	\N	\N	\N	\N	c895c8d7-59b9-48b5-b4c0-517f3453a11f
23	01919662-885c-2fca-264b-9558f5b20fe4	\N	ACCOUNT	ACTIVE_ON_SITE	2	\N	\N	\N	\N	\N	\N	\N	2026-05-29 18:11:33.57929+00	2026-05-29 18:11:33.57929+00	\N	\N	\N	\N	c895c8d7-59b9-48b5-b4c0-517f3453a11f
\.


--
-- Data for Name: user_product_flags; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.user_product_flags (user_id, sent_ready_to_coach_email, sent_hour_summary_intro_email, sent_inactive_thirty_day_email, sent_inactive_sixty_day_email, sent_inactive_ninety_day_email, gates_qualified, created_at, updated_at, in_gates_study, fall_incentive_program, paid_tutors_pilot_group, fall_incentive_enrollment_at, impact_study_enrollment_at, impact_study_campaigns, share_info_modal_dismissed_at) FROM stdin;
01919662-8804-8772-ecf7-b08dfa28c6e4	f	f	f	f	f	f	2024-08-28 00:28:45.446241+00	2024-08-28 00:28:45.446241+00	f	f	\N	\N	\N	{}	\N
01919662-8804-ad82-c517-37eaab0e19c2	f	f	f	f	f	f	2024-08-28 00:28:45.448064+00	2024-08-28 00:28:45.448064+00	f	f	\N	\N	\N	{}	\N
01919662-8804-9ccc-4601-1e98c09c946b	f	f	f	f	f	f	2024-08-28 00:28:45.449549+00	2024-08-28 00:28:45.449549+00	f	f	\N	\N	\N	{}	\N
01919662-8804-29c4-5ff7-cb6803c09fa6	f	f	f	f	f	f	2024-08-28 00:28:45.450982+00	2024-08-28 00:28:45.450982+00	f	f	\N	\N	\N	{}	\N
01919662-8804-9826-da53-f1b2a1e53205	f	f	f	f	f	f	2024-08-28 00:28:45.452468+00	2024-08-28 00:28:45.452468+00	f	f	\N	\N	\N	{}	\N
01919662-8804-cc87-1ee3-90a35b65414d	f	f	f	f	f	f	2024-08-28 00:28:45.453882+00	2024-08-28 00:28:45.453882+00	f	f	\N	\N	\N	{}	\N
01919662-885c-d39a-1749-5aaf18cf5d3b	f	f	f	f	f	f	2024-08-28 00:28:45.53321+00	2024-08-28 00:28:45.53321+00	f	f	\N	\N	\N	{}	\N
01919662-885c-2fca-264b-9558f5b20fe4	f	f	f	f	f	f	2024-08-28 00:28:45.534598+00	2024-08-28 00:28:45.534598+00	f	f	\N	\N	\N	{}	\N
01919662-885c-a174-3088-998111f7cc80	f	f	f	f	f	f	2024-08-28 00:28:45.535987+00	2024-08-28 00:28:45.535987+00	f	f	\N	\N	\N	{}	\N
0198c4d0-34aa-ef79-20b5-f1c6245c0b7c	f	f	f	f	f	f	2025-08-20 00:10:36.035748+00	2025-08-20 00:10:36.035748+00	f	f	\N	\N	\N	{}	\N
0198c4d1-f405-a71a-931c-e94965191c0a	f	f	f	f	f	f	2025-08-20 00:12:30.562089+00	2025-08-20 00:12:30.562089+00	f	f	\N	\N	\N	{}	\N
019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	f	f	f	f	f	f	2026-05-18 21:28:37.66987+00	2026-05-18 21:28:37.66987+00	f	f	\N	\N	\N	{}	\N
\.


--
-- Data for Name: user_session_metrics; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.user_session_metrics (user_id, absent_student, absent_volunteer, low_session_rating_from_coach, low_session_rating_from_student, low_coach_rating_from_student, reported, only_looking_for_answers, rude_or_inappropriate, comment_from_student, comment_from_volunteer, has_been_unmatched, has_had_technical_issues, created_at, updated_at, personal_identifying_info, graded_assignment, coach_uncomfortable, student_crisis) FROM stdin;
01919662-8804-8772-ecf7-b08dfa28c6e4	0	0	0	0	0	0	0	0	0	0	0	0	2024-08-28 00:28:45.445818+00	2024-08-28 00:28:45.445818+00	0	0	0	0
01919662-8804-ad82-c517-37eaab0e19c2	0	0	0	0	0	0	0	0	0	0	0	0	2024-08-28 00:28:45.447687+00	2024-08-28 00:28:45.447687+00	0	0	0	0
01919662-8804-9ccc-4601-1e98c09c946b	0	0	0	0	0	0	0	0	0	0	0	0	2024-08-28 00:28:45.44919+00	2024-08-28 00:28:45.44919+00	0	0	0	0
01919662-8804-29c4-5ff7-cb6803c09fa6	0	0	0	0	0	0	0	0	0	0	0	0	2024-08-28 00:28:45.450629+00	2024-08-28 00:28:45.450629+00	0	0	0	0
01919662-8804-9826-da53-f1b2a1e53205	0	0	0	0	0	0	0	0	0	0	0	0	2024-08-28 00:28:45.452144+00	2024-08-28 00:28:45.452144+00	0	0	0	0
01919662-8804-cc87-1ee3-90a35b65414d	0	0	0	0	0	0	0	0	0	0	0	0	2024-08-28 00:28:45.453552+00	2024-08-28 00:28:45.453552+00	0	0	0	0
01919662-885c-d39a-1749-5aaf18cf5d3b	0	0	0	0	0	0	0	0	0	0	0	0	2024-08-28 00:28:45.532873+00	2024-08-28 00:28:45.532873+00	0	0	0	0
01919662-885c-2fca-264b-9558f5b20fe4	0	0	0	0	0	0	0	0	0	0	0	0	2024-08-28 00:28:45.534294+00	2024-08-28 00:28:45.534294+00	0	0	0	0
01919662-885c-a174-3088-998111f7cc80	0	0	0	0	0	0	0	0	0	0	0	0	2024-08-28 00:28:45.535656+00	2024-08-28 00:28:45.535656+00	0	0	0	0
\.


--
-- Data for Name: users_certifications; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.users_certifications (user_id, certification_id, created_at, updated_at) FROM stdin;
01919662-8804-8772-ecf7-b08dfa28c6e4	1	2024-08-28 00:28:45.456864+00	2024-08-28 00:28:45.456864+00
01919662-8804-8772-ecf7-b08dfa28c6e4	16	2024-08-28 00:28:45.459785+00	2024-08-28 00:28:45.459785+00
01919662-8804-8772-ecf7-b08dfa28c6e4	17	2024-08-28 00:28:45.461179+00	2024-08-28 00:28:45.461179+00
01919662-8804-8772-ecf7-b08dfa28c6e4	11	2024-08-28 00:28:45.462765+00	2024-08-28 00:28:45.462765+00
01919662-8804-8772-ecf7-b08dfa28c6e4	4	2024-08-28 00:28:45.464017+00	2024-08-28 00:28:45.464017+00
01919662-8804-8772-ecf7-b08dfa28c6e4	20	2024-08-28 00:28:45.465507+00	2024-08-28 00:28:45.465507+00
01919662-8804-8772-ecf7-b08dfa28c6e4	5	2024-08-28 00:28:45.466711+00	2024-08-28 00:28:45.466711+00
01919662-8804-8772-ecf7-b08dfa28c6e4	9	2024-08-28 00:28:45.468263+00	2024-08-28 00:28:45.468263+00
01919662-8804-8772-ecf7-b08dfa28c6e4	3	2024-08-28 00:28:45.46948+00	2024-08-28 00:28:45.46948+00
01919662-8804-8772-ecf7-b08dfa28c6e4	6	2024-08-28 00:28:45.470805+00	2024-08-28 00:28:45.470805+00
01919662-8804-8772-ecf7-b08dfa28c6e4	19	2024-08-28 00:28:45.472072+00	2024-08-28 00:28:45.472072+00
01919662-8804-8772-ecf7-b08dfa28c6e4	18	2024-08-28 00:28:45.473433+00	2024-08-28 00:28:45.473433+00
01919662-8804-8772-ecf7-b08dfa28c6e4	15	2024-08-28 00:28:45.474608+00	2024-08-28 00:28:45.474608+00
01919662-8804-ad82-c517-37eaab0e19c2	1	2024-08-28 00:28:45.475933+00	2024-08-28 00:28:45.475933+00
01919662-8804-ad82-c517-37eaab0e19c2	12	2024-08-28 00:28:45.477365+00	2024-08-28 00:28:45.477365+00
01919662-8804-ad82-c517-37eaab0e19c2	23	2024-08-28 00:28:45.479661+00	2024-08-28 00:28:45.479661+00
01919662-8804-ad82-c517-37eaab0e19c2	16	2024-08-28 00:28:45.480819+00	2024-08-28 00:28:45.480819+00
01919662-8804-ad82-c517-37eaab0e19c2	17	2024-08-28 00:28:45.48201+00	2024-08-28 00:28:45.48201+00
01919662-8804-ad82-c517-37eaab0e19c2	10	2024-08-28 00:28:45.483248+00	2024-08-28 00:28:45.483248+00
01919662-8804-ad82-c517-37eaab0e19c2	4	2024-08-28 00:28:45.484444+00	2024-08-28 00:28:45.484444+00
01919662-8804-ad82-c517-37eaab0e19c2	20	2024-08-28 00:28:45.485968+00	2024-08-28 00:28:45.485968+00
01919662-8804-ad82-c517-37eaab0e19c2	5	2024-08-28 00:28:45.487481+00	2024-08-28 00:28:45.487481+00
01919662-8804-ad82-c517-37eaab0e19c2	9	2024-08-28 00:28:45.488815+00	2024-08-28 00:28:45.488815+00
01919662-8804-ad82-c517-37eaab0e19c2	3	2024-08-28 00:28:45.490168+00	2024-08-28 00:28:45.490168+00
01919662-8804-ad82-c517-37eaab0e19c2	6	2024-08-28 00:28:45.491493+00	2024-08-28 00:28:45.491493+00
01919662-8804-ad82-c517-37eaab0e19c2	11	2024-08-28 00:28:45.492706+00	2024-08-28 00:28:45.492706+00
01919662-8804-ad82-c517-37eaab0e19c2	19	2024-08-28 00:28:45.49402+00	2024-08-28 00:28:45.49402+00
01919662-8804-ad82-c517-37eaab0e19c2	18	2024-08-28 00:28:45.495242+00	2024-08-28 00:28:45.495242+00
01919662-8804-9ccc-4601-1e98c09c946b	1	2024-08-28 00:28:45.496514+00	2024-08-28 00:28:45.496514+00
01919662-8804-9ccc-4601-1e98c09c946b	16	2024-08-28 00:28:45.497815+00	2024-08-28 00:28:45.497815+00
01919662-8804-9ccc-4601-1e98c09c946b	17	2024-08-28 00:28:45.499091+00	2024-08-28 00:28:45.499091+00
01919662-8804-9ccc-4601-1e98c09c946b	10	2024-08-28 00:28:45.500352+00	2024-08-28 00:28:45.500352+00
01919662-8804-9ccc-4601-1e98c09c946b	4	2024-08-28 00:28:45.501475+00	2024-08-28 00:28:45.501475+00
01919662-8804-9ccc-4601-1e98c09c946b	20	2024-08-28 00:28:45.503625+00	2024-08-28 00:28:45.503625+00
01919662-8804-9ccc-4601-1e98c09c946b	5	2024-08-28 00:28:45.505101+00	2024-08-28 00:28:45.505101+00
01919662-8804-9ccc-4601-1e98c09c946b	9	2024-08-28 00:28:45.506373+00	2024-08-28 00:28:45.506373+00
01919662-8804-9ccc-4601-1e98c09c946b	3	2024-08-28 00:28:45.507682+00	2024-08-28 00:28:45.507682+00
01919662-8804-9ccc-4601-1e98c09c946b	6	2024-08-28 00:28:45.508941+00	2024-08-28 00:28:45.508941+00
01919662-8804-9ccc-4601-1e98c09c946b	11	2024-08-28 00:28:45.510522+00	2024-08-28 00:28:45.510522+00
01919662-8804-9ccc-4601-1e98c09c946b	19	2024-08-28 00:28:45.511876+00	2024-08-28 00:28:45.511876+00
01919662-8804-9ccc-4601-1e98c09c946b	18	2024-08-28 00:28:45.51322+00	2024-08-28 00:28:45.51322+00
\.


--
-- Data for Name: users_grade_levels; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.users_grade_levels (user_id, signup_grade_level_id, grade_level_id, updated_at) FROM stdin;
01919662-885c-d39a-1749-5aaf18cf5d3b	1	1	2024-08-28 00:28:45.536635+00
01919662-885c-2fca-264b-9558f5b20fe4	2	2	2024-08-28 00:28:45.537324+00
01919662-885c-a174-3088-998111f7cc80	8	8	2024-08-28 00:28:45.537793+00
019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	8	8	2026-05-18 21:28:37.66987+00
\.


--
-- Data for Name: users_ip_addresses; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.users_ip_addresses (id, ip_address_id, user_id, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: users_quizzes; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.users_quizzes (user_id, quiz_id, attempts, passed, created_at, updated_at) FROM stdin;
01919662-8804-8772-ecf7-b08dfa28c6e4	1	1	t	2024-08-28 00:28:45.514428+00	2024-08-28 00:28:45.514428+00
01919662-8804-8772-ecf7-b08dfa28c6e4	16	1	t	2024-08-28 00:28:45.515187+00	2024-08-28 00:28:45.515187+00
01919662-8804-8772-ecf7-b08dfa28c6e4	17	1	t	2024-08-28 00:28:45.515541+00	2024-08-28 00:28:45.515541+00
01919662-8804-8772-ecf7-b08dfa28c6e4	10	1	t	2024-08-28 00:28:45.515888+00	2024-08-28 00:28:45.515888+00
01919662-8804-8772-ecf7-b08dfa28c6e4	4	1	t	2024-08-28 00:28:45.516242+00	2024-08-28 00:28:45.516242+00
01919662-8804-8772-ecf7-b08dfa28c6e4	20	1	t	2024-08-28 00:28:45.516599+00	2024-08-28 00:28:45.516599+00
01919662-8804-8772-ecf7-b08dfa28c6e4	5	1	t	2024-08-28 00:28:45.516963+00	2024-08-28 00:28:45.516963+00
01919662-8804-8772-ecf7-b08dfa28c6e4	9	1	t	2024-08-28 00:28:45.51729+00	2024-08-28 00:28:45.51729+00
01919662-8804-8772-ecf7-b08dfa28c6e4	3	1	t	2024-08-28 00:28:45.517607+00	2024-08-28 00:28:45.517607+00
01919662-8804-8772-ecf7-b08dfa28c6e4	6	1	t	2024-08-28 00:28:45.517923+00	2024-08-28 00:28:45.517923+00
01919662-8804-8772-ecf7-b08dfa28c6e4	11	1	t	2024-08-28 00:28:45.518271+00	2024-08-28 00:28:45.518271+00
01919662-8804-8772-ecf7-b08dfa28c6e4	19	1	t	2024-08-28 00:28:45.518642+00	2024-08-28 00:28:45.518642+00
01919662-8804-8772-ecf7-b08dfa28c6e4	18	1	t	2024-08-28 00:28:45.518963+00	2024-08-28 00:28:45.518963+00
01919662-8804-8772-ecf7-b08dfa28c6e4	15	1	t	2024-08-28 00:28:45.519306+00	2024-08-28 00:28:45.519306+00
01919662-8804-8772-ecf7-b08dfa28c6e4	23	1	t	2024-08-28 00:28:45.519659+00	2024-08-28 00:28:45.519659+00
01919662-8804-8772-ecf7-b08dfa28c6e4	22	1	t	2024-08-28 00:28:45.519987+00	2024-08-28 00:28:45.519987+00
01919662-8804-8772-ecf7-b08dfa28c6e4	32	1	t	2024-08-28 00:28:45.520305+00	2024-08-28 00:28:45.520305+00
01919662-8804-8772-ecf7-b08dfa28c6e4	12	1	t	2024-08-28 00:28:45.52064+00	2024-08-28 00:28:45.52064+00
01919662-8804-ad82-c517-37eaab0e19c2	1	1	t	2024-08-28 00:28:45.521031+00	2024-08-28 00:28:45.521031+00
01919662-8804-ad82-c517-37eaab0e19c2	16	1	t	2024-08-28 00:28:45.521487+00	2024-08-28 00:28:45.521487+00
01919662-8804-ad82-c517-37eaab0e19c2	17	1	t	2024-08-28 00:28:45.521875+00	2024-08-28 00:28:45.521875+00
01919662-8804-ad82-c517-37eaab0e19c2	10	1	t	2024-08-28 00:28:45.522305+00	2024-08-28 00:28:45.522305+00
01919662-8804-ad82-c517-37eaab0e19c2	4	1	t	2024-08-28 00:28:45.522633+00	2024-08-28 00:28:45.522633+00
01919662-8804-ad82-c517-37eaab0e19c2	20	1	t	2024-08-28 00:28:45.522967+00	2024-08-28 00:28:45.522967+00
01919662-8804-ad82-c517-37eaab0e19c2	5	1	t	2024-08-28 00:28:45.523318+00	2024-08-28 00:28:45.523318+00
01919662-8804-ad82-c517-37eaab0e19c2	9	1	t	2024-08-28 00:28:45.523687+00	2024-08-28 00:28:45.523687+00
01919662-8804-ad82-c517-37eaab0e19c2	3	1	t	2024-08-28 00:28:45.524028+00	2024-08-28 00:28:45.524028+00
01919662-8804-ad82-c517-37eaab0e19c2	6	1	t	2024-08-28 00:28:45.524441+00	2024-08-28 00:28:45.524441+00
01919662-8804-ad82-c517-37eaab0e19c2	11	1	t	2024-08-28 00:28:45.524766+00	2024-08-28 00:28:45.524766+00
01919662-8804-ad82-c517-37eaab0e19c2	19	1	t	2024-08-28 00:28:45.525083+00	2024-08-28 00:28:45.525083+00
01919662-8804-ad82-c517-37eaab0e19c2	18	1	t	2024-08-28 00:28:45.525427+00	2024-08-28 00:28:45.525427+00
01919662-8804-9ccc-4601-1e98c09c946b	1	1	t	2024-08-28 00:28:45.525853+00	2024-08-28 00:28:45.525853+00
01919662-8804-9ccc-4601-1e98c09c946b	16	1	t	2024-08-28 00:28:45.527651+00	2024-08-28 00:28:45.527651+00
01919662-8804-9ccc-4601-1e98c09c946b	17	1	t	2024-08-28 00:28:45.528047+00	2024-08-28 00:28:45.528047+00
01919662-8804-9ccc-4601-1e98c09c946b	10	1	t	2024-08-28 00:28:45.528366+00	2024-08-28 00:28:45.528366+00
01919662-8804-9ccc-4601-1e98c09c946b	4	1	t	2024-08-28 00:28:45.528692+00	2024-08-28 00:28:45.528692+00
01919662-8804-9ccc-4601-1e98c09c946b	20	1	t	2024-08-28 00:28:45.528996+00	2024-08-28 00:28:45.528996+00
01919662-8804-9ccc-4601-1e98c09c946b	5	1	t	2024-08-28 00:28:45.529355+00	2024-08-28 00:28:45.529355+00
01919662-8804-9ccc-4601-1e98c09c946b	9	1	t	2024-08-28 00:28:45.529694+00	2024-08-28 00:28:45.529694+00
01919662-8804-9ccc-4601-1e98c09c946b	3	1	t	2024-08-28 00:28:45.530001+00	2024-08-28 00:28:45.530001+00
01919662-8804-9ccc-4601-1e98c09c946b	6	1	t	2024-08-28 00:28:45.530334+00	2024-08-28 00:28:45.530334+00
01919662-8804-9ccc-4601-1e98c09c946b	11	1	t	2024-08-28 00:28:45.530678+00	2024-08-28 00:28:45.530678+00
01919662-8804-9ccc-4601-1e98c09c946b	19	1	t	2024-08-28 00:28:45.531015+00	2024-08-28 00:28:45.531015+00
01919662-8804-9ccc-4601-1e98c09c946b	18	1	t	2024-08-28 00:28:45.531326+00	2024-08-28 00:28:45.531326+00
\.


--
-- Data for Name: users_roles; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.users_roles (user_id, role_id, created_at, updated_at) FROM stdin;
01919662-8804-8772-ecf7-b08dfa28c6e4	2	2024-08-28 00:28:45.446677+00	2024-08-28 00:28:45.446677+00
01919662-8804-ad82-c517-37eaab0e19c2	2	2024-08-28 00:28:45.448404+00	2024-08-28 00:28:45.448404+00
01919662-8804-9ccc-4601-1e98c09c946b	2	2024-08-28 00:28:45.449886+00	2024-08-28 00:28:45.449886+00
01919662-8804-29c4-5ff7-cb6803c09fa6	2	2024-08-28 00:28:45.451347+00	2024-08-28 00:28:45.451347+00
01919662-8804-9826-da53-f1b2a1e53205	2	2024-08-28 00:28:45.452825+00	2024-08-28 00:28:45.452825+00
01919662-8804-cc87-1ee3-90a35b65414d	2	2024-08-28 00:28:45.454248+00	2024-08-28 00:28:45.454248+00
01919662-885c-d39a-1749-5aaf18cf5d3b	1	2024-08-28 00:28:45.533524+00	2024-08-28 00:28:45.533524+00
01919662-885c-2fca-264b-9558f5b20fe4	1	2024-08-28 00:28:45.534904+00	2024-08-28 00:28:45.534904+00
01919662-885c-a174-3088-998111f7cc80	1	2024-08-28 00:28:45.536315+00	2024-08-28 00:28:45.536315+00
0198c4d0-34aa-ef79-20b5-f1c6245c0b7c	4	2025-08-20 00:10:36.035748+00	2025-08-20 00:10:36.035748+00
0198c4d1-f405-a71a-931c-e94965191c0a	4	2025-08-20 00:12:30.562089+00	2025-08-20 00:12:30.562089+00
01919662-8804-cc87-1ee3-90a35b65414d	3	2026-01-01 00:00:00+00	2026-01-01 00:00:00+00
019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	1	2026-05-18 21:28:37.66987+00	2026-05-18 21:28:37.66987+00
\.


--
-- Data for Name: users_schools; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.users_schools (user_id, school_id, association_type, created_at, updated_at) FROM stdin;
019e3cfd-aa4e-6ed0-61bb-6b5efb2ac2a7	01919662-87fb-76b3-54f8-db306e73e181	student_at_school	2026-05-18 21:28:37.66987+00	2026-05-18 21:28:37.66987+00
\.


--
-- Data for Name: users_student_partner_orgs_instances; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.users_student_partner_orgs_instances (user_id, student_partner_org_id, student_partner_org_site_id, deactivated_on, created_at, updated_at, student_partner_org_user_id, id) FROM stdin;
01919662-885c-2fca-264b-9558f5b20fe4	01919662-87dc-1b9c-e053-326c64a2edbc	\N	\N	2024-08-28 00:28:45.537324+00	2024-08-28 00:28:45.538838+00	\N	01a0aae0-6d0f-a8e6-a874-669bd6c75b08
01919662-885c-a174-3088-998111f7cc80	01919662-87dc-5824-8bf6-e5e408bf6f40	\N	\N	2024-08-28 00:28:45.537793+00	2024-08-28 00:28:45.538838+00	\N	01a0aae0-6d0f-08f6-b1be-e9194a81fc0c
01919662-885c-2fca-264b-9558f5b20fe4	01919662-87fe-5dbc-4b00-412d50590a2b	\N	\N	2024-08-28 00:28:45.537324+00	2024-08-28 00:28:45.539337+00	\N	01a0aae0-6d0f-4851-e326-75906ccdd656
\.


--
-- Data for Name: users_surveys; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.users_surveys (id, survey_id, user_id, session_id, survey_type_id, created_at, updated_at, progress_report_id) FROM stdin;
\.


--
-- Data for Name: users_surveys_submissions; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.users_surveys_submissions (user_survey_id, survey_question_id, survey_response_choice_id, open_response, created_at, updated_at, id) FROM stdin;
\.


--
-- Data for Name: users_training_courses; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.users_training_courses (user_id, training_course_id, complete, progress, completed_materials, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: users_volunteer_partner_orgs_instances; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.users_volunteer_partner_orgs_instances (user_id, volunteer_partner_org_id, deactivated_on, created_at, updated_at, id) FROM stdin;
01919662-8804-8772-ecf7-b08dfa28c6e4	01919662-87f7-e08c-976a-8abd40c8fd45	\N	2024-08-28 00:28:45.454635+00	2024-08-28 00:28:45.540091+00	01a0aae0-6d0f-0d4e-0176-21cb08e004be
01919662-8804-ad82-c517-37eaab0e19c2	01919662-87f7-ecae-08ec-2d9b6c13ba3c	\N	2024-08-28 00:28:45.455158+00	2024-08-28 00:28:45.540091+00	01a0aae0-6d0f-d79f-b558-eaffe87187c3
\.


--
-- Data for Name: volunteer_occupations; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.volunteer_occupations (user_id, occupation, created_at, updated_at) FROM stdin;
\.


--
-- Data for Name: volunteer_partner_orgs_upchieve_instances; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.volunteer_partner_orgs_upchieve_instances (id, volunteer_partner_org_id, deactivated_on, created_at, updated_at) FROM stdin;
01919662-8864-a2f1-7c2b-d418fd074e99	01919662-87f7-ecae-08ec-2d9b6c13ba3c	\N	2024-08-28 00:28:45.431653+00	2024-08-28 00:28:45.539676+00
01919662-8864-b428-98c9-11b49f5ba801	01919662-87f7-e08c-976a-8abd40c8fd45	\N	2024-08-28 00:28:45.432353+00	2024-08-28 00:28:45.539676+00
\.


--
-- Data for Name: volunteer_profiles; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.volunteer_profiles (user_id, volunteer_partner_org_id, timezone, approved, onboarded, photo_id_s3_key, photo_id_status, linkedin_url, college, company, languages, experience, city, state, country, created_at, updated_at, total_volunteer_hours, elapsed_availability, info_shared_with_students, is_sharing_online_status) FROM stdin;
01919662-8804-8772-ecf7-b08dfa28c6e4	01919662-87f7-e08c-976a-8abd40c8fd45	America/New_York	t	t	\N	\N	\N	Volunteer College	\N	\N	\N	\N	\N	\N	2024-08-28 00:28:45.454635+00	2024-08-28 00:28:45.454635+00	\N	\N	\N	t
01919662-8804-ad82-c517-37eaab0e19c2	01919662-87f7-ecae-08ec-2d9b6c13ba3c	America/New_York	t	t	\N	\N	\N	Volunteer College	\N	\N	\N	\N	\N	\N	2024-08-28 00:28:45.455158+00	2024-08-28 00:28:45.455158+00	\N	\N	\N	t
01919662-8804-9ccc-4601-1e98c09c946b	\N	America/Denver	t	t	\N	\N	\N	Volunteer College	\N	\N	\N	\N	\N	\N	2024-08-28 00:28:45.455493+00	2024-08-28 00:28:45.455493+00	\N	\N	\N	t
01919662-8804-9826-da53-f1b2a1e53205	\N	America/New_York	f	f	\N	\N	\N	Volunteer College	\N	\N	\N	\N	\N	\N	2024-08-28 00:28:45.456156+00	2024-08-28 00:28:45.456156+00	\N	\N	\N	t
01919662-8804-cc87-1ee3-90a35b65414d	\N	America/New_York	t	t	\N	\N	\N		\N	\N	\N	\N	\N	\N	2024-08-28 00:28:45.456518+00	2024-08-28 00:28:45.456518+00	\N	\N	\N	t
01919662-8804-29c4-5ff7-cb6803c09fa6	\N	America/New_York	t	f	\N	\N	\N	Volunteer College	\N	\N	\N	\N	\N	\N	2024-08-28 00:28:45.455818+00	2024-08-28 00:28:45.455818+00	\N	\N	\N	t
\.


--
-- Data for Name: volunteer_reference_statuses; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.volunteer_reference_statuses (id, name, created_at, updated_at) FROM stdin;
1	sent	2024-08-28 00:28:43.735893+00	2024-08-28 00:28:43.735893+00
2	submitted	2024-08-28 00:28:43.736288+00	2024-08-28 00:28:43.736288+00
3	approved	2024-08-28 00:28:43.736564+00	2024-08-28 00:28:43.736564+00
4	rejected	2024-08-28 00:28:43.736969+00	2024-08-28 00:28:43.736969+00
5	removed	2024-08-28 00:28:43.737275+00	2024-08-28 00:28:43.737275+00
6	unsent	2024-08-28 00:28:43.737603+00	2024-08-28 00:28:43.737603+00
\.


--
-- Data for Name: volunteer_references; Type: TABLE DATA; Schema: upchieve; Owner: admin
--

COPY upchieve.volunteer_references (id, user_id, first_name, last_name, email, status_id, sent_at, affiliation, relationship_length, patient, positive_role_model, agreeable_and_approachable, communicates_effectively, rejection_reason, additional_info, created_at, updated_at, trustworthy_with_children) FROM stdin;
\.


--
-- Name: ban_reasons_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.ban_reasons_id_seq', 7, true);


--
-- Name: certifications_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.certifications_id_seq', 35, true);


--
-- Name: cities_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.cities_id_seq', 2, true);


--
-- Name: email_domain_blocklist_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.email_domain_blocklist_id_seq', 9118, true);


--
-- Name: grade_levels_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.grade_levels_id_seq', 9, true);


--
-- Name: ip_addresses_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.ip_addresses_id_seq', 16, true);


--
-- Name: moderation_actions_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.moderation_actions_id_seq', 1, true);


--
-- Name: moderation_categories_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.moderation_categories_id_seq', 28, true);


--
-- Name: moderation_rules_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.moderation_rules_id_seq', 1, false);


--
-- Name: moderation_settings_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.moderation_settings_id_seq', 51, true);


--
-- Name: moderation_type_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.moderation_type_id_seq', 3, true);


--
-- Name: notification_methods_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.notification_methods_id_seq', 4, true);


--
-- Name: notification_priority_groups_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.notification_priority_groups_id_seq', 22, true);


--
-- Name: notification_types_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.notification_types_id_seq', 2, true);


--
-- Name: nths_actions_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.nths_actions_id_seq', 9, true);


--
-- Name: nths_candidate_applications_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.nths_candidate_applications_id_seq', 1, false);


--
-- Name: nths_chapter_number_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.nths_chapter_number_seq', 1, false);


--
-- Name: nths_chapter_statuses_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.nths_chapter_statuses_id_seq', 3, true);


--
-- Name: nths_group_actions_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.nths_group_actions_id_seq', 1, false);


--
-- Name: nths_group_checklist_item_progress_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.nths_group_checklist_item_progress_id_seq', 1, false);


--
-- Name: nths_group_roles_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.nths_group_roles_id_seq', 2, true);


--
-- Name: nths_school_affiliation_statuses_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.nths_school_affiliation_statuses_id_seq', 6, true);


--
-- Name: photo_id_statuses_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.photo_id_statuses_id_seq', 4, true);


--
-- Name: progress_report_analysis_types_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.progress_report_analysis_types_id_seq', 2, true);


--
-- Name: progress_report_focus_areas_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.progress_report_focus_areas_id_seq', 2, true);


--
-- Name: progress_report_info_types_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.progress_report_info_types_id_seq', 2, true);


--
-- Name: progress_report_prompts_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.progress_report_prompts_id_seq', 1, true);


--
-- Name: progress_report_statuses_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.progress_report_statuses_id_seq', 4, true);


--
-- Name: question_tags_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.question_tags_id_seq', 3, true);


--
-- Name: question_types_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.question_types_id_seq', 4, true);


--
-- Name: quiz_questions_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.quiz_questions_id_seq', 461, true);


--
-- Name: quiz_review_materials_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.quiz_review_materials_id_seq', 45, true);


--
-- Name: quiz_subcategories_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.quiz_subcategories_id_seq', 445, true);


--
-- Name: quizzes_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.quizzes_id_seq', 37, true);


--
-- Name: referrals_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.referrals_id_seq', 12, true);


--
-- Name: report_reasons_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.report_reasons_id_seq', 9, true);


--
-- Name: session_flags_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.session_flags_id_seq', 38, true);


--
-- Name: shareable_domains_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.shareable_domains_id_seq', 1, false);


--
-- Name: signup_sources_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.signup_sources_id_seq', 11, true);


--
-- Name: subjects_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.subjects_id_seq', 41, true);


--
-- Name: survey_questions_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.survey_questions_id_seq', 49, true);


--
-- Name: survey_questions_question_tags_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.survey_questions_question_tags_id_seq', 6, true);


--
-- Name: survey_response_choices_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.survey_response_choices_id_seq', 130, true);


--
-- Name: survey_types_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.survey_types_id_seq', 5, true);


--
-- Name: surveys_context_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.surveys_context_id_seq', 233, true);


--
-- Name: surveys_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.surveys_id_seq', 41, true);


--
-- Name: surveys_survey_questions_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.surveys_survey_questions_id_seq', 215, true);


--
-- Name: text_moderation_patterns_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.text_moderation_patterns_id_seq', 1, false);


--
-- Name: tool_types_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.tool_types_id_seq', 2, true);


--
-- Name: topics_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.topics_id_seq', 6, true);


--
-- Name: training_courses_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.training_courses_id_seq', 2, true);


--
-- Name: user_actions_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.user_actions_id_seq', 23, true);


--
-- Name: user_roles_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.user_roles_id_seq', 6, true);


--
-- Name: volunteer_reference_statuses_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.volunteer_reference_statuses_id_seq', 6, true);


--
-- Name: weekdays_id_seq; Type: SEQUENCE SET; Schema: upchieve; Owner: admin
--

SELECT pg_catalog.setval('upchieve.weekdays_id_seq', 1, false);


--
-- PostgreSQL database dump complete
--

\unrestrict Z2zInuUyMqA0ySaQN4O1JDfhfJmBmZYVoE0WAm1fCkkz9PfCU5EuiBmEJ8nfLd8

