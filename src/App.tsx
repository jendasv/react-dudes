import {useEffect, useRef, useState} from 'react'
import './App.scss'
import {motion,AnimatePresence} from "framer-motion";

type Dude = {
    id: number,
    who: string,
    what: string,
    cool: number
}

function App() {
    const defaultCoolness = 11
    const inputWhoRef = useRef<HTMLInputElement | null>(null)
    const [newWho, setNewWho] = useState('')
    const [newWhat, setNewWhat] = useState('')
    const [characters, setCharacters] = useState<Dude[]>([
    ])

    useEffect(() =>{
         fetch('https://api.npoint.io/b5828a4873f5e4c7c424')
             .then(response => response.json())
             .then(json => setCharacters(json))
    }, [])

    let handleWho = (event: any) => {
        setNewWho(event.target.value)
    }

    let handleWhat = (event: any) => {
        setNewWhat(event.target.value)
    }
    let handleCool = (event: React.ChangeEvent<HTMLInputElement>, dude: Dude) => {
        const newCool = parseInt(event.target.value)

        setCharacters(state => {
            return state.map(item => dude === item ? {...item, cool: newCool} : item)
        })
    }

    let removeDude = (dude: Dude) => {
        setCharacters(state => state.filter(item => item !== dude))
    }

    let resetForm = () => {
        setNewWho('')
        setNewWhat('')
        scrollToInput()
        inputWhoRef.current?.focus()
    }

    const scrollToInput = () => {
        inputWhoRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    let addNewDude = (event: any) => {
        if (event.key !== 'Enter') return
        if (!newWho || !newWhat) return

        setCharacters(state => {
            const newDude = {
                id: Math.max(...characters.map(d => d.id)) + 1,
                who: newWho,
                what: newWhat,
                cool: defaultCoolness
            }
            return [...state, newDude]
        })
        resetForm()
    }

    let listOfDudes = () => {
        return characters.map((dude: any) => (
                <motion.li
                    key={dude.id}
                    className="dude"
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.75 }}
                    transition={{ duration: 0.3, ease: 'easeInOut'}}
                >
                    <a className="ctrl" onClick={() => removeDude(dude)}>x</a>

                    <article className={
                        dude.cool < 10 ? 'faded' : dude.cool > 50 ? 'gold' : ''
                    }>
                        {dude.who}
                        <span>{dude.what}</span>
                    </article>

                    <input
                        type="number"
                        className="ctrl"
                        value={dude.cool}
                        onChange={(e) => handleCool(e, dude)}
                    />
                </motion.li>
            )
        )
    }

    return (
        <div>
            <ul>
                <AnimatePresence>
                    {listOfDudes()}
                </AnimatePresence>
            </ul>
            <form className="add-new" onKeyDown={addNewDude}>
                <input
                    autoFocus
                    ref={inputWhoRef}
                    type="text"
                    value={newWho}
                    onChange={handleWho}
                />
                <input
                    type="text"
                    value={newWhat}
                    onChange={handleWhat}
                />
            </form>
            <p className="preview">
                {newWho}
                <br/>
                <small>{newWhat}</small>
            </p>
        </div>
    )
}

export default App
