import { useNavigate } from "react-router-dom";
import { useState } from "react";
import CardButton from "../components/CardButton.jsx";
import ThemeSheet from "../components/ThemeSheet.jsx";

export default function Home() {
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <div className="wrap">
      <header className="homeHeader">
        <div className="homeTopRow">
          <div>
            <div className="homeTitle">편의 어플</div>
            <div className="homeSub">필요한 기능만 빠르게</div>
          </div>
          <button className="iconBtn" onClick={() => setOpen(true)} aria-label="settings" type="button">⚙️</button>
        </div>
        <div className="pillRow">
          <span className="pill">다크모드</span>
          <span className="pill">로그인 없음</span>
        </div>
      </header>

      <main className="content">
        <div className="grid">
          <CardButton icon="🍕" title="배달비 나누기" desc="더치페이 자동 계산" onClick={() => nav("/delivery")} />
          <CardButton icon="💳" title="정산" desc="누가 누구에게 얼마" onClick={() => nav("/settle")} />
          <CardButton icon="🍜" title="뭐먹지" desc="조건으로 걸러서 결정" onClick={() => nav("/pick")} />
          <CardButton icon="🧠" title="사도 되나?" desc="소비 판단 도우미" onClick={() => nav("/spend")} />
          <CardButton icon="💊" title="복용 알림" desc="복용 체크 + 알림" onClick={() => nav("/med")} />
        </div>

        <div className="hint">팁: 결과 카드 오른쪽 <b>복사</b> 버튼으로 공유 가능!</div>
      </main>

      <ThemeSheet open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
