import { useContext } from 'react'
import { Container } from './styled.jsx'
import Header from '../../components/Header'
import { UserContext } from '../../contexts/UserContext';

function Home() {

  const { user, setUser } = useContext(UserContext);

  function onChangeCPF(event) {
    setUser({...user, cpf: event.target.value})
  }
  function onChangeTelef(event) {
    setUser({...user, telefone: event.target.value})
  }
  function onChangeDataN(event) {
    setUser({...user, dataN: event.target.value})
  }

  return (
    <Container>
      <Header title={user.name}/>
      <h3>CPF</h3>
      <input type='text' onChange={onChangeCPF} value={user.cpf}/>
      <h3>Telefone</h3>
      <input type='text' onChange={onChangeTelef} value={user.telefone}/>
      <h3>Data de Nascimento</h3>
      <input type='text' onChange={onChangeDataN} value={user.dataN}/>
    </Container>
  );

}

export default Home;
