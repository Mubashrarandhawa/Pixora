
import { Box, styled } from '@mui/material';

// components
import Posts from "./Posts";
import Suggestions from './Suggestions';

const Container = styled(Box)`
    margin: 60px auto 0 auto;
    width: 614px;
    display: flex;
    flex-direction: column;
    align-items: stretch;
`

const Home = () => {
    return (
        <>
            <Container>
                <Suggestions />
                <Posts />
            </Container>
        </>
    )
}

export default Home;