function PriorityBadge({ priority }) {

  const styles = {
    High: {
      bg: "bg-red-100",
      text: "text-red-700",
      dot: "bg-red-500",
    },

    Medium: {
      bg: "bg-yellow-100",
      text: "text-yellow-700",
      dot: "bg-yellow-500",
    },

    Low: {
      bg: "bg-green-100",
      text: "text-green-700",
      dot: "bg-green-500",
    },
  };


 const style = styles[priority] || styles.Medium;


  return (
    <div
      className={`
        inline-flex
        items-center
        gap-2
        px-3
        py-1
        rounded-full
        text-sm
        font-medium
        ${style.bg}
        ${style.text}
      `}
    >
      <span
        className={`
          w-3
          h-3
          rounded-full
          ${style.dot}
        `}
      ></span>

      {priority}
    </div>
  );
}

export default PriorityBadge;