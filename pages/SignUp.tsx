import { AuthCard } from '@/page-components'
import styles from '../styles/SignUp.module.scss'

const SignUp = () => {
  return (
    <div className={styles.signUp}>
      <AuthCard type='register' />
    </div>
  )
}

export default SignUp
