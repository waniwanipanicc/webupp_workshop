"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewPost() {
  const router = useRouter();
  const [author, setAuthor] = useState("");
  const [instrument, setInstrument] = useState("トランペット");
  const [song, setSong] = useState("");
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!author.trim() || !song.trim() || !text.trim()) {
      alert("すべての項目を入力してください。");
      return;
    }

    // 投稿完了のアラートを表示してトップページへ戻る
    alert("投稿が完了しました！");
    router.push("/");
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-logo">演奏メモ</h1>
        <p className="app-subtitle">新しい演奏の思い出を記録しよう</p>
      </header>

      <main className="form-card">
        <h2 className="form-title">今日の演奏を記録する ✍️</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="author">
              <span>👤</span> お名前
            </label>
            <input
              id="author"
              type="text"
              className="form-input"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="例：ゆい"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="instrument">
              <span>🎺</span> 担当楽器
            </label>
            <select
              id="instrument"
              className="form-select"
              value={instrument}
              onChange={(e) => setInstrument(e.target.value)}
            >
              <option value="トランペット">トランペット</option>
              <option value="トロンボーン">トロンボーン</option>
              <option value="アルトサックス">アルトサックス</option>
              <option value="フルート">フルート</option>
              <option value="クラリネット">クラリネット</option>
              <option value="ピアノ">ピアノ</option>
              <option value="バイオリン">バイオリン</option>
              <option value="チェロ">チェロ</option>
              <option value="ギター">ギター</option>
              <option value="ベース">ベース</option>
              <option value="ドラム">ドラム</option>
              <option value="パーカッション">パーカッション</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="song">
              <span>🎵</span> 演奏した曲名
            </label>
            <input
              id="song"
              type="text"
              className="form-input"
              value={song}
              onChange={(e) => setSong(e.target.value)}
              placeholder="例：アルヴァマー序曲"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="text">
              <span>📝</span> 今日の思い出や感想
            </label>
            <textarea
              id="text"
              className="form-textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="例：高音のFが綺麗に出て嬉しかった！みんなと音が合わさった時の感覚が最高でした。"
              required
            />
          </div>

          <div className="form-actions">
            <Link href="/" className="btn btn-secondary">
              キャンセル
            </Link>
            <button type="submit" className="btn btn-primary">
              投稿する
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
