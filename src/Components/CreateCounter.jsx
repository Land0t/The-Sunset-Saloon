import {useState} from 'react';
import Counter from './Counter.jsx';

function CreateCounter({ showForm, onCounterCreated}) {
    const [title, setTitle] = useState('');
    const [counters, setCounters] = useState([]);
    const [integer, setInteger] = useState('0')
    const [error, setError] = useState('');

    function deleteCounter(id) {
        setCounters((current) =>
            current.filter((counter) => counter.id !== id))
    }

    function addCounter() {
        if (!title.trim()) {
            setError('Please enter a title to add a counter!');
            return;
        };
        setError('');
        setCounters((current) => [
            ...current,
            {id: current.length, title:  title.trim(), integer: Math.abs(Number(integer))},
        ]);

        onCounterCreated()
        setTitle('');
        setInteger('0')
    }

    return (
    <>
    {showForm && (
        <>
        {error && <p role="alert" style={{color: 'red'}}>{error}</p>}
        <p>What is the title of this counter?</p>
        <input
      value={title}
      onChange={(event) => { 
        setTitle(event.target.value);
        setError('');
      }}
      
      placeholder="Title..."
      />
      <p> How do you want to count by? Up and down by 2's or 5's, etc.</p>
      <input
      type="number"
      min="0"
      step='1'
        value={integer}
        onChange={(event) => 
            setInteger(event.target.value)}
      />
    <button 
        type="button"
        className="btn"
        onClick={addCounter}
    >Add this Counter to the page
    </button>
    </>
    )}

    {counters.map((counter) => (
        <Counter 
            key={counter.id} 
            id={counter.id}
            title={counter.title}
            integer={counter.integer}
            onDelete={deleteCounter}
            />
    ))}
</>
    );
}
export default CreateCounter