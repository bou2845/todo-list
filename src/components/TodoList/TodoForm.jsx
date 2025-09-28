import { useState} from "react";
import { useTodoContext } from "../../contexts/TodoContext";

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


    const closeForm = () => {
        const form = document.getElementsByClassName('addForm')[0];
        const btnAddToDo = document.getElementsByClassName('btnAddToDo')[0];
        form.style.display = 'none';
        btnAddToDo.style.display = 'block';
    }



    return (
        <form className="addForm" onSubmit={handleSubmit}>
            <input
                type="text"
                value={inputText}
                onChange={handleChange}
                placeholder="Ajouter une nouvelle tâche..."
            />
            <div className="btn-container">
                <button id="btnAddSubmit" disabled type="submit">Add</button>
                <button onClick={closeForm}>Close</button>
            </div>
            
        </form>
    );
}
export default TodoForm;