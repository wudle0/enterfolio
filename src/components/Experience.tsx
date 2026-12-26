import { useState } from "react";
import { Box, Button, Link, Stack, Tooltip, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import type { SiteData } from "../data/content";
import { TechIcon } from "./TechIcon";
import iosLogo from "../assets/image/img_ios_logo.png";
import browserLogo from "../assets/image/browser_logo.png";
import uiverseLogo from "../assets/icons/uiverse.svg";

type Entry = {
	id: string;
	period: string;
	org: string;
	role: string[];
	stack: string[];
};

const UIVERSE_URL = "https://uiverse.wudle-001.workers.dev";

const detailByEntryId: Record<string, string[]> = {
	w1: [
		"카드사 AX 구축 : UI 설계 및 구현 [100%]",
		"LLM 기반 AI 서비스 UI 컴포넌트 및 레이아웃 개발 [100%]",
		"AI 서비스 사용자 인터페이스 및 화면 요소 구현 [100%]",
		"Storybook 기반 공통 UI 컴포넌트 개발 고도화 [100%]",
	],
	w2: [
		"디자인시스템 구성 및 정립 [70%]",
		"목업 환경 구축 [100%]",
		"IaaS, PaaS 제품 웹 UI 개발 [75%]",
		"ai 기반 신규 서비스 (LLM) UI 개발 [100%]",
		"* 현업 보안 유지 및 트래픽 관리 이슈로 인해 단일 페이지만 재구성하여 제공합니다.",
	],
	w3: [
		"웹앱 마크업 및 프론트 개발 [70%]",
		"백오피스 프론트 개발 [100%]",
		"자사 홈페이지 개발 [100%]",
		"* 현업 보안 유지 및 트래픽 관리 이슈로 인해 페이지 바로가기는 제공하지 않습니다.",
	],
	w4: [
		"논문 플랫폼 검색 모듈",
		"세무사무소 신고 자동화 플랫폼",
		"가구사 이벤트 페이지",
		"공기관 PC 메신저",
		"공기관 정책 테스트",
		"* 현업 보안 유지 및 트래픽 관리 이슈로 인해 페이지 바로가기는 제공하지 않습니다.",
	],
	p1: [
		"기획 및 정책 제작 [100%]",
		"웹 개발 [100%]",
		`* ${UIVERSE_URL}`,
	],
	p2: [
		"기획 및 정책 제작 [40%]",
		"웹 개발 [100%]",
		"웹뷰 앱 제작 [100%]",
		"* https://apps.apple.com/kr/app/%EC%9A%B0%EB%A6%AC%EC%A7%91%EC%9D%80%EC%96%B4%EB%94%94%EC%97%90-%EB%B0%A9%EA%B5%AC%ED%95%98%EA%B8%B0-%EC%B2%B4%ED%81%AC%EB%A6%AC%EC%8A%A4%ED%8A%B8/id6762584559",
	],
	p3: [
		"기획 및 정책 제작 [100%]",
		"웹 개발 [100%]",
		"* 보안 유지 및 트래픽 관리 이슈로 인해 페이지 바로가기는 제공하지 않습니다.",
	],
	p4: [
		"기획 및 정책 제작 [100%]",
		"웹 개발 [100%]",
		"* https://presenttest.netlify.app/",
		"* https://homehobby.netlify.app/",
	],
};

const DESIGN_SYSTEM_DETAIL = "디자인시스템 구성 및 정립 [70%]";
const DESIGN_SYSTEM_DETAIL_URL = "https://design-exam.pages.dev";

const STAR_URL_LABELS: Record<string, string> = {
	"https://presenttest.netlify.app/": "[선물추천 테스트 바로가기]",
	"https://homehobby.netlify.app/": "[취미찾기 테스트 바로가기]",
};

function BrowserLink({ href }: { href: string }) {
	return (
		<Link
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			aria-label="브라우저에서 보기"
			underline="none"
			sx={{
				display: "inline-flex",
				flexDirection: "column",
				alignItems: "center",
				textAlign: "center",
				gap: "6px",
				color: "inherit",
				"&:hover": { textDecoration: "none" },
				"&:hover .experience-browser-badge": {
					opacity: 0.92,
				},
			}}>
			<Box
				className="experience-browser-badge"
				component="img"
				src={browserLogo}
				alt="브라우저에서 열기"
				sx={{
					height: "40px",
					width: "auto",
					display: "block",
					borderRadius: 1,
					transition: "opacity 0.2s ease",
				}}
			/>
			<Typography
				component="span"
				variant="caption"
				sx={{
					fontSize: "11px",
					fontWeight: 600,
					letterSpacing: "0.04em",
					color: "var(--pf-text-muted)",
					lineHeight: 1.2,
					textAlign: "center",
				}}>
				[브라우저]
			</Typography>
		</Link>
	);
}

function UiverseLink({ href }: { href: string }) {
	return (
		<Link
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			aria-label="UIverse 바로가기"
			underline="none"
			sx={{
				display: "inline-flex",
				flexDirection: "column",
				alignItems: "center",
				gap: "6px",
				color: "inherit",
				transition: "opacity 0.2s ease",
				"&:hover": { opacity: 0.92, textDecoration: "none" },
			}}>
			<Box component="img" src={uiverseLogo} alt="" sx={{ width: "40px", height: "40px" }} />
			<Typography
				component="span"
				variant="caption"
				sx={{
					fontSize: "11px",
					fontWeight: 600,
					letterSpacing: "0.04em",
					color: "var(--pf-text-muted)",
					lineHeight: 1.2,
				}}>
				[바로가기]
			</Typography>
		</Link>
	);
}

function TimelineBlock({ entries }: { entries: Entry[] }) {
	const [openId, setOpenId] = useState<string | null>(null);

	return (
		<Stack spacing={4}>
			{entries.map((e) => {
				const open = openId === e.id;
				return (
					<Box key={e.id} component="article" className="experience-entry">
						<Stack
							direction={{ xs: "row", sm: "column" }}
							alignItems={{ xs: "center", sm: "flex-start" }}
							spacing={1}
							className="experience-meta">
							<Box aria-hidden className="experience-dot" />
							<Typography component="time" className="experience-period">
								{e.period}
							</Typography>
						</Stack>
						<Box className="experience-panel">
							<Typography className="experience-org">{e.org}</Typography>
							{e.role.map((line) => (
								<Typography key={line} className="experience-role">
									{line}
								</Typography>
							))}
							<Stack direction="row" flexWrap="wrap" gap={0.5} className="experience-stack">
								{e.stack.map((name) => (
									<Tooltip key={name} title={name} arrow enterDelay={150}>
										<Box component="span" sx={{ display: "inline-flex" }}>
											<TechIcon name={name} size={36} />
										</Box>
									</Tooltip>
								))}
							</Stack>
							<Button
								type="button"
								onClick={() => setOpenId(open ? null : e.id)}
								aria-expanded={open}
								className="experience-detail-btn"
								startIcon={
									<ExpandMoreIcon
										className={
											open
												? "experience-expand-icon experience-expand-icon--open"
												: "experience-expand-icon"
										}
									/>
								}>
								주요 업무 내용 보기
							</Button>
							{open ? (
								<Typography component="div" className="experience-detail">
									{(detailByEntryId[e.id] ?? [""]).map((line) => {
										const isStarLine = line.startsWith("* ");
										const text = isStarLine ? line.slice(2) : line;
										const isUrlLike = /^(https?:\/\/)?[a-z0-9.-]+\.[a-z]{2,}(\/\S*)?$/i.test(text);
										const href = isUrlLike && !text.startsWith("http") ? `https://${text}` : text;
										const isDesignSystemDetail = line === DESIGN_SYSTEM_DETAIL;
										const isAppStoreLink = isStarLine && text.startsWith("https://apps.apple.com/");

										return (
											<Box
												key={line}
												component="span"
												display="block"
												sx={isStarLine ? { mt: "12px" } : undefined}>
												{isAppStoreLink ? (
													<Box
														sx={{
															display: "inline-flex",
															flexDirection: "row",
															alignItems: "flex-start",
															gap: 3,
															flexWrap: "wrap",
														}}>
														<Link
															href={href}
															target="_blank"
															rel="noopener noreferrer"
															aria-label="App Store에서 보기"
															underline="none"
															sx={{
																display: "inline-flex",
																flexDirection: "column",
																alignItems: "center",
																textAlign: "center",
																gap: "6px",
																color: "inherit",
																"&:hover": { textDecoration: "none" },
																"&:hover .experience-appstore-badge": {
																	opacity: 0.92,
																},
															}}>
															<Box
																className="experience-appstore-badge"
																component="img"
																src={iosLogo}
																alt="App Store에서 다운로드"
																sx={{
																	height: "40px",
																	width: "auto",
																	display: "block",
																	borderRadius: 1,
																	transition: "opacity 0.2s ease",
																}}
															/>
															<Typography
																component="span"
																variant="caption"
																sx={{
																	fontSize: "11px",
																	fontWeight: 600,
																	letterSpacing: "0.04em",
																	color: "var(--pf-text-muted)",
																	lineHeight: 1.2,
																	textAlign: "center",
																}}>
																[iOS]
															</Typography>
														</Link>
														<Box
															component="span"
															aria-label="Android(AOS) 출시 예정"
															sx={{
																display: "inline-flex",
																flexDirection: "column",
																alignItems: "center",
																textAlign: "center",
																gap: "6px",
																cursor: "default",
															}}>
															<Box
																component="img"
																src={iosLogo}
																alt=""
																aria-hidden
																sx={{
																	height: "40px",
																	width: "auto",
																	display: "block",
																	borderRadius: 1,
																	filter: "grayscale(1)",
																	opacity: 0.55,
																}}
															/>
															<Typography
																component="span"
																variant="caption"
																sx={{
																	fontSize: "11px",
																	fontWeight: 600,
																	letterSpacing: "0.04em",
																	color: "var(--pf-text-muted)",
																	lineHeight: 1.2,
																	textAlign: "center",
																}}>
																[AOS]
															</Typography>
															<Typography
																component="span"
																variant="caption"
																sx={{
																	fontSize: "11px",
																	fontWeight: 500,
																	color: "var(--pf-text-muted)",
																	lineHeight: 1.2,
																	opacity: 0.85,
																	textAlign: "center",
																}}>
																-출시예정-
															</Typography>
														</Box>
														<BrowserLink href="https://homewhere.pages.dev/" />
													</Box>
												) : isStarLine && text === UIVERSE_URL ? (
													<UiverseLink href={href} />
												) : isStarLine && isUrlLike ? (
													<Link href={href} target="_blank" rel="noopener noreferrer">
														{STAR_URL_LABELS[text] ?? text}
													</Link>
												) : isStarLine ? (
													line
												) : isDesignSystemDetail ? (
													<Box
														component="span"
														sx={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
														{`- ${line}`}
														<Link
															href={DESIGN_SYSTEM_DETAIL_URL}
															target="_blank"
															rel="noopener noreferrer"
															underline="none"
															sx={{
																display: "inline-flex",
																alignItems: "center",
																justifyContent: "center",
																height: "24px",
																px: "10px",
																borderRadius: "9999px",
																backgroundColor: "var(--pf-primary)",
																color: "#fff",
																fontSize: "12px",
																fontWeight: 600,
																lineHeight: 1,
																transition: "filter 0.2s ease",
																"&:hover": {
																	filter: "brightness(0.95)",
																	textDecoration: "none",
																},
															}}>
															바로가기
														</Link>
													</Box>
												) : (
													`- ${line}`
												)}
											</Box>
										);
									})}
								</Typography>
							) : null}
						</Box>
					</Box>
				);
			})}
		</Stack>
	);
}

export function Experience({ site }: { site: SiteData }) {
	const { experience: x } = site;
	return (
		<Box component="section" id="experience" aria-labelledby="exp-heading" className="experience">
			<Typography id="exp-heading" component="h2" className="experience-title">
				{x.title}
			</Typography>
			<Typography className="experience-subtitle">
				{x.lead.map((line) => (
					<Box component="span" key={line} className="experience-subtitle-line">
						{line}
					</Box>
				))}
			</Typography>
			<Typography className="experience-section-label">{x.workLabel}</Typography>
			<TimelineBlock entries={x.work} />
			<Typography className="experience-section-label experience-section-label--spaced">
				{x.projectLabel}
			</Typography>
			<TimelineBlock entries={x.projects} />
		</Box>
	);
}
