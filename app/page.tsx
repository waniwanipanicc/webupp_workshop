"use client";

import { useState } from "react";
import Link from "next/link";

type Post = {
  id: string;
  author: string;
  instrument: string;
  song: string;
  text: string;
  createdAt: string;
  likes: number;
  isLiked?: boolean;
};

const INITIAL_POSTS: Post[] = [
  {
    id: "1",
    author: "ゆい",
    instrument: "トロンボーン",
    song: "アルヴァマー序曲",
    text: "今日の合奏でついに高音のFが綺麗に出た！アルヴァマーはテンポが速くて大変だけど、みんなと音がピタッと重なったときのゾクゾク感がたまらないなぁ。本番に向けてもっと練習しよう！",
    createdAt: "2026-05-31 10:00",
    likes: 5,
  },
  {
    id: "2",
    author: "たくみ",
    instrument: "アルトサックス",
    song: "宝島",
    text: "サックスのソロパート、ビブラートをもっと滑らかにかけたい。先輩から「息のスピードを意識して」とアドバイスをもらったので、明日の個人練習でロングトーンからやり直してみます！",
    createdAt: "2026-05-31 11:30",
    likes: 8,
  },
  {
    id: "3",
    author: "さくら",
    instrument: "フルート",
    song: "「千と千尋の神隠し」メドレー",
    text: "木管の細かい連符の掛け合いがすごく綺麗にきまった！フルートの柔らかい音色がホールの響きに溶け込んでいく感じがして最高に気持ちよかったです。音楽やっててよかったー！",
    createdAt: "2026-05-31 13:15",
    likes: 12,
  }
];

// 楽器名からアイコン（絵文字）を返すヘルパー関数
const getInstrumentEmoji = (instrument: string): string => {
  switch (instrument) {
    case "トランペット":
      return "🎺";
    case "トロンボーン":
      return "🪊";
    case "アルトサックス":
      return "🎷";
    case "フルート":
      return "🪈";
    case "クラリネット":
      return "🎶";
    case "ピアノ":
      return "🎹";
    case "バイオリン":
    case "チェロ":
      return "🎻";
    case "ギター":
      return "🎸";
    case "ベース":
      return "🎸";
    case "ドラム":
    case "パーカッション":
      return "🥁";
    default:
      return "🎵"; // 見つからない場合のデフォルト
  }
};

export default function Home() {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);

  const handleLike = (id: string) => {
    setPosts(prevPosts =>
      prevPosts.map(post => {
        if (post.id === id) {
          const isLiked = !post.isLiked;
          return {
            ...post,
            isLiked,
            likes: isLiked ? post.likes + 1 : post.likes - 1
          };
        }
        return post;
      })
    );
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-logo">演奏メモ</h1>
        <p className="app-subtitle">演奏した曲と、今日の演奏の思い出や感想をシェアしよう</p>
      </header>

      <div className="new-post-btn-container">
        <Link href="/new" className="btn-new-post">
          <span>✍️</span> メモを書く
        </Link>
      </div>

      <main className="posts-list">
        {posts.map((post) => (
          <article key={post.id} className="post-card">
            <div className="post-header">
              <div className="author-info">
                <div className="author-avatar" title={post.instrument} style={{ fontSize: "1.4rem" }}>
                  {getInstrumentEmoji(post.instrument)}
                </div>
                <div className="author-name-container">
                  <span className="author-name">{post.author}</span>
                  <span className="instrument-badge">{post.instrument}</span>
                </div>
              </div>
              <span className="post-date">{post.createdAt}</span>
            </div>

            <div className="song-tag">
              <span className="song-icon">🎵</span>
              <span>{post.song}</span>
            </div>

            <p className="post-text">{post.text}</p>

            <div className="post-footer">
              <button 
                className={`like-button ${post.isLiked ? 'liked' : ''}`}
                onClick={() => handleLike(post.id)}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <span className="like-count">{post.likes}</span>
              </button>
            </div>
          </article>
        ))}
      </main>
    </div>
  );
}
