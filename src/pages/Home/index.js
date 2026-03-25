import { useContext } from 'react'
import { Container } from './styled.jsx'
import Header from '../../components/Header'
import { UserContext } from '../../contexts/UserContext';

function Home() {

  const { user, setUser } = useContext(UserContext);

  function onChangeName(event) {
    setUser({...user, name: event.target.value})
  }

  return (
    <Container>
      <Header title="Home"/>
      <h3>Nome</h3>
      <input type='text' onChange={onChangeName} value={user.name}/>
    </Container>
  );

}

export default Home;
