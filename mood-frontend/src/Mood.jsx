import { useEffect, useState } from "react";
import axios from "axios";
import './Mood.css'

function Mood() {
    const [mood, setMood] = useState("");
    const [note, setNote] = useState("");
    const [date, setDate] = useState("");
    const [moods, setMoods] = useState([]);
    const [editMood, setEditMood] = useState(null)


    async function addMood(e) {
        e.preventDefault();
        if (!mood.trim() || !note.trim()) {
            alert("Please fill in all fields");
            return;
        }
        getMoods();
        setMood("");
        setNote("");
        setDate("");
        let response;

        if (editMood) {

            response = await axios.put(`http://localhost:5000/moods/${editMood}`,
                {
                    mood,
                    note,
                    date
                }
            );
            setEditMood(null);
            getMoods();
            setMood("");
            setNote("");
            setDate("");
        } else {
            response = await axios.post("http://localhost:5000/moods",
                {
                    mood,
                    note,
                    date
                }
            )

        }
        alert(response.data.message);

    }
    //edit
    function updateMood(item) {
        setMood(item.mood);
        setNote(item.note);
        setDate(item.date);
        setEditMood(item._id);
    }

    //get
    async function getMoods() {
        try {
            const response = await axios.get("http://localhost:5000/moods");
            setMoods(response.data)
        } catch (error) {
            console.log(error);

        }
    }

    //delete
    async function deleteMood(id) {

        const confirmDlt = window.confirm("Are you sure you want to delete this mood?")
        if (!confirmDlt) {
            return;
        }

        try {
            const response = await axios.delete(`http://localhost:5000/moods/${id}`)
            alert(response.data.message);
            getMoods();
        } catch (error) {
            console.log(error);
            alert("delete failed")

        }
    }
    useEffect(() => {
        getMoods();
    }, [])

    const happy = moods.filter(m => m.mood === "Happy").length;
    const sad = moods.filter(m => m.mood === "Sad").length;
    const angry = moods.filter(m => m.mood === "Angry").length;
    const tired = moods.filter(m => m.mood === "Tired").length;
    const excited = moods.filter(m => m.mood === "EXcited").length;

    return (
        <div className="container">
            {/* add mood */}
            <h1> 😜 Mood App 🤓</h1>
            <form onSubmit={addMood}>
                <input type="text" placeholder="Add Mood" value={mood} required onChange={(e) => setMood(e.target.value)} />
                <br /> <br />
                <input type="text" placeholder="Add Note" value={note} required onChange={(e) => setNote(e.target.value)} />
                <br /> <br />
                <input type="date" placeholder="Add Date" value={date} min="1" required onChange={(e) => setDate(e.target.value)} />
                <br /> <br />
                <button className="save-btn" type="submit">{editMood ? "Update Mood" : "Save Mood"}</button>
            </form>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Mood</th>
                        <th>Note</th>
                        <th>Date</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {moods.map((item) => (
                        <tr key={item._id}>
                            <td>{item.mood}</td>
                            <td>{item.note}</td>
                            <td>{item.date}</td>
                            <td>
                                <button className="edit-btn" type="button" onClick={() => updateMood(item)}>Edit</button>
                                <button className="delete-btn" type="button" onClick={() => deleteMood(item._id)}>Delete</button>
                            </td>
                        </tr>

                    ))}
                </tbody>
            </table>

            <div className="stats">
                <h2>Mood Statistics</h2>
                <p>😊 Happy: {happy}</p>
                <p>😢 Sad: {sad}</p>
                <p>😠 Angry: {angry}</p>
                <p>😴 Tired: {tired}</p>
                <p>🤩 Excited: {excited}</p>
            </div>
        </div>
    )
}
export default Mood