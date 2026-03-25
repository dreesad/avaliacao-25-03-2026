import { useContext } from 'react'
import { Container } from './styled.jsx'
import Header from '../../components/Header'
import { UserContext } from '../../contexts/UserContext';

function Home() {

  const { user } = useContext(UserContext);


  return (
    <Container>
      <Header title={user.name}/>
      <h3>{user.cpf}</h3>
      <h3>{user.telefone}</h3>
      <h3>{user.dataN}</h3>
      <h3>{user.logadoro} , {user.logadoronum}</h3>
      <h3>{user.cep}</h3>
      <h3>{user.estado}</h3>
    </Container>
  );

}

export default Home;