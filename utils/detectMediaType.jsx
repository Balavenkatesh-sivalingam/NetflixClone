export const detectMediaType = (item) => {
  if (item?.first_air_date) return "tv";
  if (item?.release_date) return "movie";
  return "movie";
};
