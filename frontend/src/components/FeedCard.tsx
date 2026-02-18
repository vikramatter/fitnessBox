import { motion } from 'framer-motion';
import { ThumbsUp, MessageCircle, MoreHorizontal, Pin } from 'lucide-react';
import { Post } from '../data/mockData';

interface FeedCardProps {
  post: Post;
  index: number;
}

export const FeedCard = ({ post, index }: FeedCardProps) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.1 }}
      className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
      data-testid={`feed-card-${post.id}`}
    >
      {post.isPinned && (
        <div className="flex items-center gap-2 mb-4 text-muted-foreground text-sm" data-testid="pinned-indicator">
          <Pin className="w-4 h-4" />
          <span>This is a pinned post</span>
        </div>
      )}

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <motion.img
            whileHover={{ scale: 1.1 }}
            src={post.avatar}
            alt={post.author}
            className="w-12 h-12 rounded-full border-2 border-border"
            data-testid={`author-avatar-${post.id}`}
          />
          <div>
            <h3 className="font-semibold text-base" data-testid={`author-name-${post.id}`}>{post.author}</h3>
            <p className="text-sm text-muted-foreground">{post.timestamp}</p>
          </div>
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-2 hover:bg-secondary rounded-full transition-colors"
          data-testid={`post-menu-${post.id}`}
        >
          <MoreHorizontal className="w-5 h-5" />
        </motion.button>
      </div>

      <p className="text-foreground mb-4 leading-relaxed" data-testid={`post-content-${post.id}`}>{post.content}</p>

      {post.image && (
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="rounded-xl overflow-hidden mb-4 cursor-pointer"
        >
          <img
            src={post.image}
            alt="Post content"
            className="w-full h-auto object-cover"
            data-testid={`post-image-${post.id}`}
          />
        </motion.div>
      )}

      <div className="flex items-center gap-6 pt-4 border-t border-border">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          data-testid={`like-button-${post.id}`}
        >
          <div className="flex items-center gap-1">
            <span className="text-lg">👍</span>
            <span className="text-lg">🔥</span>
          </div>
          <span className="font-semibold">{post.likes}</span>
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          data-testid={`comment-button-${post.id}`}
        >
          <MessageCircle className="w-5 h-5" />
          <span className="font-medium">{post.comments} Comments</span>
        </motion.button>
      </div>
    </motion.div>
  );
};
