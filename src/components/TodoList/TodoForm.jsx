import { useState} from "react";
import { useTodoContext } from "../../contexts/TodoContext";
import { Trans, t } from "@lingui/macro";


function TodoForm(){
    const [inputText, setInputText] = useState(""); // champ texte local
    const { actions } = useTodoContext(); 

    const handleChange = (e) => {
        const btnAddSubmit = document.getElementById('btnAddSubmit');
        setInputText(e.target.value);
        if (e.target.value.trim()) {
            btnAddSubmit.disabled = false;
        } else {
            btnAddSubmit.disabled = true;
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputText.trim()) {
          actions.addTodo(inputText.trim());
          setInputText("");
        }

    };

    return (
        <div className="todo-row">
            <form className="todo-item addForm" onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={inputText}
                    onChange={handleChange}
                    className="inputEdit"
                    placeholder={t`Ajoutez une nouvelle tâche...`}
                />
                <div className="btn-container">
                    <button id="btnAddSubmit" disabled type="submit"><Trans>Ajouter</Trans></button>
                </div>
                
            </form>
        </div>
    );
}
export default TodoForm;