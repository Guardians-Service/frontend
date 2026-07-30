// 백엔드 Category.name(영문 슬러그) → 한글 짧은 라벨. 카테고리가 추가되면 여기만 갱신하면 된다.
// (매핑에 없는 이름은 원문 그대로 보여준다 — 라벨 갱신 전에도 화면이 깨지지는 않는다.)
const categoryLabels: Record<string, string> = {
    Web: "웹",
    Crypto: "암호",
    Forensic: "포렌식",
    BruteForce: "브루트포스",
    SourceLeak: "소스리크",
    Injection: "인젝션",
    XSS: "XSS",
    "Auth & Access Control": "인증/접근제어",
    "Crypto & Forensics": "암호/포렌식",
    "Server-Side Exploitation": "서버사이드",
};

export function getCategoryLabel(name: string): string {
    return categoryLabels[name] ?? name;
}
