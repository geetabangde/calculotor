import React from "react";
import css from "./ButtonContainer.module.css";
function ButtonContainer() {
  const buttonNames = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "+",
    "-",
    "*",
    "C",
    "0",
    "=",
    "/",
  ];
  return (
    <>
      <div id="button-container" className={css.buttonContainer}>
        {buttonNames.map((name) => {
          return (
            <button className={css.button} key={name}>
              {name}
            </button>
          );
        })}
      </div>
    </>
  );
}
export default ButtonContainer;
