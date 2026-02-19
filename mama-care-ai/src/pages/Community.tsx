import { useState } from "react";
import Layout from "@/components/Layout";
import { Heart, MessageCircle, Plus, ThumbsUp, Lock } from "lucide-react";

interface Post {
  id: number;
  author: string;
  avatar: string;
  content: string;
  trimester: string;
  likes: number;
  comments: number;
  time: string;
  liked: boolean;
  anonymous: boolean;
}

const initialPosts: Post[] = [
  {
    id: 1, author: "Meera K.", avatar: "M", content: "Just had my 20-week scan and everything looks perfect! The doctor said my baby is healthy and growing well. So grateful for this community's support during my anxious moments! 🥰",
    trimester: "2nd", likes: 42, comments: 8, time: "2h ago", liked: false, anonymous: false,
  },
  {
    id: 2, author: "Anonymous", avatar: "A", content: "Does anyone else feel extremely tired in the 1st trimester? I can barely get through the day without napping. My family doesn't understand but I know you all will! 😅",
    trimester: "1st", likes: 67, comments: 15, time: "4h ago", liked: true, anonymous: true,
  },
  {
    id: 3, author: "Sunita R.", avatar: "S", content: "Started prenatal yoga this week as suggested by MamaCare AI! The back pain has reduced significantly. Highly recommend the exercises in the app! 🧘‍♀️",
    trimester: "3rd", likes: 29, comments: 5, time: "6h ago", liked: false, anonymous: false,
  },
  {
    id: 4, author: "Anonymous", avatar: "A", content: "Feeling anxious about labor. Any moms who have been through it — what should I expect? Any tips for natural delivery? Need support from experienced mamas! 🙏",
    trimester: "3rd", likes: 54, comments: 22, time: "1d ago", liked: false, anonymous: true,
  },
  {
    id: 5, author: "Priya N.", avatar: "P", content: "My baby shower was today! My village women's group organized it beautifully. Feeling so loved and supported. Motherhood is truly a blessing! 💕",
    trimester: "3rd", likes: 88, comments: 12, time: "2d ago", liked: false, anonymous: false,
  },
];

const trimesterFilters = ["All", "1st", "2nd", "3rd"];
const trimesterColors: Record<string, string> = {
  "1st": "bg-accent-soft text-accent",
  "2nd": "bg-primary-soft text-primary",
  "3rd": "bg-secondary-soft text-secondary",
};

export default function Community() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [newPost, setNewPost] = useState({ content: "", trimester: "2nd", anonymous: false });

  const toggleLike = (id: number) => {
    setPosts(posts.map(p => p.id === id ? { ...p, likes: p.liked ? p.likes - 1 : p.likes + 1, liked: !p.liked } : p));
  };

  const addPost = () => {
    if (!newPost.content.trim()) return;
    const post: Post = {
      id: Date.now(),
      author: newPost.anonymous ? "Anonymous" : "Priya D.",
      avatar: newPost.anonymous ? "A" : "P",
      content: newPost.content,
      trimester: newPost.trimester,
      likes: 0, comments: 0,
      time: "Just now",
      liked: false,
      anonymous: newPost.anonymous,
    };
    setPosts([post, ...posts]);
    setNewPost({ content: "", trimester: "2nd", anonymous: false });
    setShowForm(false);
  };

  const filtered = filter === "All" ? posts : posts.filter(p => p.trimester === filter);

  return (
    <Layout>
      <div className="px-4 pt-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-heading font-black text-foreground text-xl">Mom's Community 👥</h2>
            <p className="text-muted-foreground text-sm">Connect, share &amp; support each other</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-1.5 bg-primary text-primary-foreground rounded-2xl px-4 py-2.5 font-bold text-sm shadow-health active:scale-95"
          >
            <Plus size={18} />
            Post
          </button>
        </div>

        {/* New Post Form */}
        {showForm && (
          <div className="card-health animate-fade-in">
            <h3 className="font-heading font-bold text-foreground mb-3">Share Your Experience</h3>
            <textarea
              value={newPost.content}
              onChange={e => setNewPost({ ...newPost, content: e.target.value })}
              placeholder="Share something with the community..."
              rows={3}
              className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm resize-none"
            />
            <div className="flex items-center gap-2 mt-3">
              <select
                value={newPost.trimester}
                onChange={e => setNewPost({ ...newPost, trimester: e.target.value })}
                className="bg-muted border border-border rounded-xl px-3 py-2 text-foreground text-sm focus:outline-none"
              >
                <option value="1st">1st Trimester</option>
                <option value="2nd">2nd Trimester</option>
                <option value="3rd">3rd Trimester</option>
              </select>
              <button
                onClick={() => setNewPost({ ...newPost, anonymous: !newPost.anonymous })}
                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl transition-all ${
                  newPost.anonymous ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                <Lock size={13} />
                Anonymous
              </button>
              <button onClick={addPost} className="ml-auto bg-primary text-primary-foreground rounded-xl px-4 py-2 font-bold text-sm">
                Post
              </button>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Members", value: "12.4K", icon: "👩" },
            { label: "Posts Today", value: "89", icon: "💬" },
            { label: "Helping", value: "1.2K", icon: "🤝" },
          ].map(({ label, value, icon }) => (
            <div key={label} className="card-health text-center">
              <span className="text-xl block mb-1">{icon}</span>
              <p className="font-heading font-black text-foreground text-lg">{value}</p>
              <p className="text-muted-foreground text-xs">{label}</p>
            </div>
          ))}
        </div>

        {/* Trimester Filter */}
        <div className="flex gap-2">
          {trimesterFilters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 py-2 rounded-2xl text-sm font-bold transition-all ${
                filter === f ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted text-muted-foreground"
              }`}
            >
              {f === "All" ? "All" : `${f} Tri`}
            </button>
          ))}
        </div>

        {/* Posts */}
        <div className="flex flex-col gap-3 pb-2">
          {filtered.map(post => (
            <div key={post.id} className="card-health animate-fade-in">
              {/* Post Header */}
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-sm ${
                  post.anonymous ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground"
                }`}>
                  {post.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-foreground text-sm">{post.author}</p>
                    {post.anonymous && <Lock size={10} className="text-muted-foreground" />}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${trimesterColors[post.trimester]}`}>
                      {post.trimester} Tri
                    </span>
                    <span className="text-xs text-muted-foreground">{post.time}</span>
                  </div>
                </div>
              </div>

              <p className="text-foreground text-sm leading-relaxed mb-3">{post.content}</p>

              {/* Actions */}
              <div className="flex items-center gap-4 pt-2 border-t border-border">
                <button
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-1.5 font-bold text-sm transition-all ${
                    post.liked ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <Heart size={18} fill={post.liked ? "hsl(347 77% 60%)" : "none"} />
                  {post.likes}
                </button>
                <button className="flex items-center gap-1.5 text-muted-foreground font-bold text-sm">
                  <MessageCircle size={18} />
                  {post.comments}
                </button>
                <button className="flex items-center gap-1.5 text-muted-foreground font-bold text-sm ml-auto">
                  <ThumbsUp size={16} />
                  Support
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
