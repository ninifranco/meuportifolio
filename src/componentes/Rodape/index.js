import styles from './Rodape.module.css';
// import { ReactComponent as MarcaRegistrada} from 'assets/marca_registrada.svg'
 
function Rodape(){
    return(
        <footer className={styles.rodape}>
            Desenvolvido no Curso de Desenvolvido de Sistemas - Sesi Senai
        </footer>
    )
}
 
export default Rodape