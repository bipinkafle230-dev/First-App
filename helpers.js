// src/utils/helpers.js

export const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const calculateLikesPercentage = (likes, totalViews) => {
  if (totalViews === 0) return 0;
  return ((likes / totalViews) * 100).toFixed(2);
};

export const isPostLiked = (postId, likedPosts) => {
  return likedPosts.has(postId);
};

export const isPostBookmarked = (postId, bookmarkedPosts) => {
  return bookmarkedPosts.has(postId);
};