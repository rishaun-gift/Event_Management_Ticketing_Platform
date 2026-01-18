exports.rankAndExplain = (events, userTags) => {
  // Normalize user-selected tags
  const normalizedUserTags = userTags.map(t => t.toLowerCase());

  return events
    .map(e => {
      // Normalize event tags (IMPORTANT FIX)
      const eventTags = e.tags.map(t =>
        t.tag?.name ? t.tag.name.toLowerCase() : t.name.toLowerCase()
      );

      // Find matched tags
      const matched = eventTags.filter(tag =>
        normalizedUserTags.includes(tag)
      );

      return {
        ...e,
        score: matched.length,
        reason:
          matched.length > 0
            ? `Recommended because you like ${matched.join(", ")}`
            : ""
      };
    })
    .filter(e => e.score > 0)
    .sort((a, b) => b.score - a.score);
};
