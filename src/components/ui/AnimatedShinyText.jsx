import { forwardRef, useState } from "react";
import { motion } from "framer-motion";

const AnimatedShinyText = forwardRef(function AnimatedShinyText(
  {
    text,
    gradientColors = "linear-gradient(90deg, #A78BFA, #F5F5F7, #67E8F9, #A78BFA)",
    gradientAnimationDuration = 3,
    hoverEffect = false,
    className = "",
    textClassName = "",
    style,
    ...props
  },
  ref,
) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div ref={ref} className={className} style={style} {...props}>
      <motion.h2
        className={textClassName}
        style={{
          background: gradientColors,
          backgroundSize: "200% auto",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          textShadow: isHovered ? "0 0 22px rgba(167,139,250,0.32)" : "none",
          margin: 0,
        }}
        animate={{ backgroundPosition: ["0% 0", "100% 0", "0% 0"] }}
        transition={{ duration: gradientAnimationDuration, repeat: Infinity, ease: "easeInOut" }}
        onHoverStart={() => hoverEffect && setIsHovered(true)}
        onHoverEnd={() => hoverEffect && setIsHovered(false)}
      >
        {text}
      </motion.h2>
    </div>
  );
});

export { AnimatedShinyText };
