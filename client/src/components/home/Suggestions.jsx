
import { Box, styled, Typography } from '@mui/material';

import Peoples from './Peoples';

const Container = styled(Box)`
    width: 100%;
    margin: 0 0 24px 0;
    padding-bottom: 20px;
    border-bottom: 1px solid #dbdbdb;
`

const Text = styled(Typography)`
    color: #737373;
    font-size: 13px;
    font-weight: 600;
    margin: 0 0 12px 4px;
`

const Suggestions = () => {

    return (
        <Container>
            <Text>Suggestions For You</Text>
            <Peoples />
        </Container>
    )
}

export default Suggestions;