export const admin = (req, res, next) => {
  // Check if user is authenticated
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }
  
  // Check if user is admin
  if (req.user.role === "admin") {
    return next();
  }
  
  console.log("Admin access denied for user:", {
    id: req.user._id,
    email: req.user.email,
    role: req.user.role
  });
  
  return res.status(403).json({ 
    message: "Access denied. Admin only.",
    userRole: req.user.role 
  });
};

