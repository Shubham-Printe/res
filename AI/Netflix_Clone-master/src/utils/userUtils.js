/**
 * Utility functions for user-related operations
 */

/**
 * Generate initials from a user's name
 * @param {string} name - The user's full name
 * @returns {string} - The initials (up to 2 characters)
 */
export const getInitials = (name) => {
  if (!name || typeof name !== 'string') {
    return 'U'; // Default fallback
  }

  const words = name.trim().split(/\s+/);
  
  if (words.length === 1) {
    // Single word: take first 2 characters
    return words[0].substring(0, 2).toUpperCase();
  } else {
    // Multiple words: take first letter of first two words
    return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
  }
};

/**
 * Get user avatar display (initials or custom avatar)
 * @param {object} user - The user object
 * @returns {string} - The avatar to display
 */
export const getUserAvatar = (user) => {
  if (!user) return 'U';
  
  // If user has a custom avatar, use it
  if (user.avatar && user.avatar.length <= 2) {
    return user.avatar;
  }
  
  // Otherwise, generate initials from name
  return getInitials(user.name);
};
