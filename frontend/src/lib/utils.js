export const capitialize = (str) => (str ? str.charAt(0).toUpperCase() + str.slice(1) : "");

export const getAvatarUrl = (profilePic, fallbackSeed = "user") => {
  if (!profilePic || profilePic.includes("avatar.iran.liara.run")) {
    return `https://api.dicebear.com/9.x/avataaars/svg?seed=${encodeURIComponent(fallbackSeed)}`;
  }
  return profilePic;
};