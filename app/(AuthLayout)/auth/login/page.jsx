import Seo from '@/shared/layouts-components/seo/seo'
import React from 'react'
import LoginComponent from '../../../../components/authentication'

const Login = () => {
    return (
        <>
            <Seo title={"Login"} />
            <LoginComponent />
        </>
    )
}

export default Login
