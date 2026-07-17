


function StatCard({ title, value, color, icon }) {
  const Icon = icon;
const colorStyles = {
  blue: {
    text: "text-blue-600",
    bg: "bg-blue-100",
  },

  green: {
    text: "text-green-600",
    bg: "bg-green-100",
  },

  yellow: {
    text: "text-yellow-600",
    bg: "bg-yellow-100",
  },

  purple: {
    text: "text-purple-600",
    bg: "bg-purple-100",
  },
};
  return (
    <div  className="
        flex flex-col
        bg-white
        border border-gray-200
        p-6
        rounded-2xl
        shadow-md
        w-56
        transition-all
        duration-300
        hover:shadow-lg
        hover:-translate-y-1
      ">

      <h3 className="text-sm font-medium text-gray-500">
        {title}
      </h3>

    <div
  className={`
    w-16
    h-16
    rounded-full
    flex
    flex-col
    items-center
    justify-center
    mt-4
    mx-auto
    ${colorStyles[color].bg}
  `}
>
  <Icon
    className={`w-5 h-5 ${colorStyles[color].text}`}
  />

  <p
    className={`
      text-xl
      font-bold
      ${colorStyles[color].text}
    `}
  >
    {value}
  </p>
</div>
</div>
    
  );
}

export default StatCard;