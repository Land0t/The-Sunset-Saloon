
import CreateCounter from "/src/Components/CreateCounter.jsx"
import {useState} from 'react'

function CountersPage() {
  const [showCounterTemplate, setShowCounterTemplate] = useState(false)

   return (
     <>
       <h1>Dalton's Fantastical Counter of counters!</h1>

       {!showCounterTemplate && (
         <button
           type="button"
           className="btn"
           onClick={() => setShowCounterTemplate(true)}
         >
           Add a New Counter!
         </button>
       )}

       <CreateCounter 
        showForm={showCounterTemplate}
        onCounterCreated={() => setShowCounterTemplate(false)}/>
     </>);
    };

export default CountersPage