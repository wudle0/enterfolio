/** 로컬 아이콘 — 오프라인에서도 표시되도록 CDN 대신 번들에 포함 */

// --- PNG (커스텀 / CDN에 없거나 대체) ---
import iconVuex from "../assets/image/icon_vuex.png";
import iconPinia from "../assets/image/icon_pinia.png";
import iconEchart from "../assets/image/icon_echart.png";
import iconLottie from "../assets/image/icon_lottie.png";
import iconRecoil from "../assets/image/icon_recoil.png";
import iconVite from "../assets/image/icon_vite.png";
import iconZeplin from "../assets/image/icon_zeplin.png";
import iconConfluence from "../assets/image/icon_confluence.png";

// --- SVG (Simple Icons) ---
import claude from "../assets/icons/claude.svg";

// --- SVG (LobeHub Icons) ---
import codex from "../assets/icons/codex.svg";

// --- SVG (devicon 미러) ---
import html5 from "../assets/icons/devicon/html5-original.svg";
import css3 from "../assets/icons/devicon/css3-original.svg";
import javascript from "../assets/icons/devicon/javascript-original.svg";
import typescript from "../assets/icons/devicon/typescript-original.svg";
import react from "../assets/icons/devicon/react-original.svg";
import vuejs from "../assets/icons/devicon/vuejs-original.svg";
import sass from "../assets/icons/devicon/sass-original.svg";
import redux from "../assets/icons/devicon/redux-original.svg";
import materialui from "../assets/icons/devicon/materialui-original.svg";
import antdesign from "../assets/icons/devicon/antdesign-plain.svg";
import jquery from "../assets/icons/devicon/jquery-original.svg";
import chartjs from "../assets/icons/devicon/chartjs-original.svg";
import webpack from "../assets/icons/devicon/webpack-original.svg";
import github from "../assets/icons/devicon/github-original.svg";
import gitlab from "../assets/icons/devicon/gitlab-original.svg";
import cloudflare from "../assets/icons/devicon/cloudflare-original.svg";
import google from "../assets/icons/devicon/google-original.svg";
import figma from "../assets/icons/devicon/figma-original.svg";
import xd from "../assets/icons/devicon/xd-plain.svg";
import photoshop from "../assets/icons/devicon/photoshop-plain.svg";
import illustrator from "../assets/icons/devicon/illustrator-plain.svg";
import nextjs from "../assets/icons/devicon/nextjs-original.svg";
import styledcomponents from "../assets/icons/devicon/styledcomponents-plain.svg";
import chakraui from "../assets/icons/devicon/chakraui-plain.svg";
import jest from "../assets/icons/devicon/jest-plain.svg";
import storybook from "../assets/icons/devicon/storybook-plain.svg";
import tailwindcss from "../assets/icons/devicon/tailwindcss-original.svg";
import amazonwebservices from "../assets/icons/devicon/amazonwebservices-plain-wordmark.svg";
import viteSvg from "../assets/icons/devicon/vite-original.svg";

/** 프로젝트 카드 장식용 */
export const shapes = {
	v0: react,
	v1: nextjs,
	v3: tailwindcss,
	v4: storybook,
	v5: webpack,
	v6: viteSvg,
} as const;

/**
 * `TechIcon` / 경력·프로젝트 스택 — 키는 `content.ts` 문자열과 동일해야 함
 */
export const skillSrc: Record<string, string> = {
	HTML5: html5,
	CSS3: css3,
	Javascript: javascript,
	typescript: typescript,
	"React.js": react,
	"Vue.js": vuejs,
	Scss: sass,

	Redux: redux,
	Recoil: iconRecoil,
	Vuex: iconVuex,
	Pinia: iconPinia,
	MUI: materialui,
	"ant-design": antdesign,
	jQuery: jquery,
	"Chart.js": chartjs,
	Echarts: iconEchart,
	Lottie: iconLottie,
	confluence: iconConfluence,
	claude: claude,
	codex: codex,

	Webpack: webpack,
	GitHub: github,
	GitLab: gitlab,
	CloudFlare: cloudflare,
	"Google Analytics": google,
	Vite: iconVite,

	Figma: figma,
	XD: xd,
	Zeplin: iconZeplin,
	Photoshop: photoshop,
	Illustrator: illustrator,

	"Next.js": nextjs,
	"React-hook-form": react,
	"Styled-components": styledcomponents,
	"Chakra-UI": chakraui,
	Jest: jest,
	"React-testing-library": jest,
	Storybook: storybook,
	Zustand: redux,
	"Tanstack-query": react,
	Antd: antdesign,
	"tailwind css": tailwindcss,
	"AWS Amplify": amazonwebservices,
	"Github, Github workflow": github,
};

/** Features 카드 썸네일 (미사용 시 참고용) */
export const features = {
	f1: react,
	f2: chartjs,
	f3: github,
};

/** 블로그 카드 썸네일 */
export const blogThumbs = {
	ts: typescript,
	antd: antdesign,
	msw: jest,
};
