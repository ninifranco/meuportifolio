import styles from './Home.module.css';
import minhaFoto from '../../assets/minhaFoto.png';
import Sobremim from '../../componentes/SobreMim';
import Projetos from '../../componentes/Projetos';
import Contato from '../../componentes/Contato';
 
function Home(){
    return(
        <>
        <div className={styles.home}>
        <p id='home'></p>
 

            
            <div >
                <div className={styles.espacamento}>
                    <h1 className={styles.h1}>olá meu nome é</h1>
                    <h2 className={styles.h2}>Nicole Franco</h2>
                </div>
                <div className={styles.tamanho}>
                    <h3>Eu sou estudante de Desenvolvimento de Sistemas.
                         Faço esse curso há 2 anos no Senai – Pederneiras, onde adquiri conhecimentos em programação, banco de dados, análise de sistemas eestilização de sites. Durante esse período, participei de projetos práticos que me ajudaram a desenvolver habilidades técnicas e de trabalho em equipe.</h3>
                </div>
            </div>

            <div className={styles.imagens}>
                <img
                        className={styles.minhaFoto}
                        src={minhaFoto}
                        alt='Foto da Nih'
                    />  
            </div>
        </div>

        <div>
           
       

        </div>

           
             <Sobremim />
             <Projetos />
             <Contato />
 
        </>
           
    )
}
 
export default Home