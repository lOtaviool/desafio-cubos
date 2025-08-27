import styled from "styled-components"
import logo from "../assets/logo-cubos.svg"

const Layout = styled.div`
    position: sticky;
    background-color: #12111380;
    top: 0;
    left: 0;
    right: 0;
    border-bottom: 1px solid #F1E6FD30;
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    bord
    gap: 1rem;
    padding: 0 1rem;
    z-index: 1;
`

const Content = styled.div`
    display: flex;
    color: #fff;
    padding: 5px;
    gap: 5px;
    align-items: center;
    justify-content: center;
`

export default function Header(){
    return(
        <Layout>
            <Content>
                <img width='200px' src={logo} alt="Logo" />
                <h2>Movies</h2>
            </Content>
        </Layout>
    )
}