

import { Box, styled, Typography } from '@mui/material';
import { useSelector } from 'react-redux';

import { emptyprofilePicture } from '../../constants/data';
import { getUser } from '../../redux/features/userSlice';
import { followUser } from '../../services/api';


const Component = styled(Box)`
    display: flex;
    flex-direction: column;
    align-items: center;
    flex-shrink: 0;
    width: 76px;
    cursor: pointer
`

const ProfilePicture = styled('img')({
    borderRadius: '50%',
    height: 56,
    width: 56,
    border: '1px solid #dbdbdb'
});

const Wrapper = styled(Box)`
    margin-top: 8px;
    text-align: center;
`;

const Name = styled(Typography)`
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 76px;
`;

const Tags = styled(Typography)`
    font-size: 11px;
    color: #8e8e8e;
`

const Follow = styled(Typography)`
    margin-top: 6px;
    font-size: 11px;
    font-weight: 600;
    color: #262626;
    border: 1px solid #dbdbdb;
    border-radius: 4px;
    padding: 3px 10px;
`

const People = ({ user, setCaptureClick }) => {

    const account = useSelector(getUser);

    const openProfile = () => {

    }

    const onFollowClick = async () => {
        await followUser({ account: account.username, user: user.username })
        setCaptureClick(prevState => !prevState);
    }

    return (
        <>
            {
                !account.following.find(data => data.username === user.username) && account.username !== user.username &&
                    <Component onClick={() => openProfile()}>
                        <ProfilePicture src={user.ProfilePicture || emptyprofilePicture} alt="profile picture" />
                        <Wrapper>
                            <Name>{user.username}</Name>
                            <Tags>Popular</Tags>
                        </Wrapper>
                        <Follow onClick={() => onFollowClick()}>Follow</Follow>
                    </Component>
            }
        </>
    )
}

export default People;