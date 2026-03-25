import {  useContext } from 'react'
import { Container } from './styled.jsx'
import Header from '../../components/Header'
import { UserContext } from '../../contexts/UserContext';

function Home() {

  const { user, setUser } = useContext(UserContext);

  function onChangeLogad(event) {
    setUser({...user, logadoro: event.target.value})
  }
  function onChangeLogadnum(event) {
    setUser({...user, logadoronum: event.target.value})
  }
  function onChangeCEP(event) {
    setUser({...user, cep: event.target.value})
  }
  function onChangeEstado(event) {
    setUser({...user, estado: event.target.value})
  }

  return (
    <Container>
      <Header title={user.name}/>
      <h3>Logradouro</h3>
      <input type='text' onChange={onChangeLogad} value={user.logadoro}/>
      <h3>Num</h3>
      <input type='text' onChange={onChangeLogadnum} value={user.logadoronum}/>
      <h3>Cep</h3>
      <input type='text' onChange={onChangeCEP} value={user.cep}/>
      <h3>Estado</h3>
      <input type='text' onChange={onChangeEstado} value={user.estado}/>

      <h1>Dados Pessoais</h1>

      <h2>{user.cpf}</h2>
      <h2>{user.telefone}</h2>
      <h2>{user.dataN}</h2>
    </Container>
  );

}

export default Home;