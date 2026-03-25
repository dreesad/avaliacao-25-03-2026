import {useState} from 'react'
import { UserContext } from '../contexts/UserContext'

export default function UserProvider({ children }) {

    const [user, setUser] = useState(
        { name: 'Visitante', 
        cpf: '123.456.789.01', 
        telefone: '(12)3456-7890', 
        dataN: 'dd/mm/aaaa',
        logadoro: 'avenida kagaronacama', 
        logadoronum: '123',
        cep: '12345-678', 
        estado: 'paraná'
        });

    return (
        <UserContext.Provider value={{user, setUser}}>
            {children}
        </UserContext.Provider>
    )

}