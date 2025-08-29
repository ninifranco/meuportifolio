import styles from './Contato.module.css';
 
function Contato(){
    return(
        <section className={styles.contatos}>
            <p id='contato'></p>
        <h1 className={styles.titulo}>Contatos</h1>
        <p className={styles.paragrafo}>Email: ninifranco2105@gmail.com</p>
        <p className={styles.paragrafo}>Telefone: (14) 99999-9999</p>
        <p className={styles.paragrafo}>GitHub: <a href="https://github.com/ninifranco" target="_blank" rel="noreferrer">https://github.com/ninifranco</a></p>
    </section>
   
    )
}
export default Contato