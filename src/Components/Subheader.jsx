import React from "react";

const SubHeader = ({ items, onToggle }) => {
  if (items.length === 0) {
    return <p><i>Nothing to do buddy. Sleep!</i></p>;
  }

  return (
    <ol>
      {items.map((item) => (
        <li
          key={item.id}
          onClick={() => onToggle(item.id)}
          style={{
            textDecoration: item.completed ? "line-through" : "none",
            cursor: "pointer"
          }}
        >
          {item.text}
        </li>
      ))}
    </ol>
  );
};

export default SubHeader;