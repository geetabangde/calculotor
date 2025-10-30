import ButtonContainer from "./ButtonContainer";
import css from "./App.module.css";
function App(){
  return(
    <>
      <div id="calculator" className={css.calculator}>
      <input type="text" id="display"/>
      <ButtonContainer/>
      </div>
    </>
  )
}
export default App;