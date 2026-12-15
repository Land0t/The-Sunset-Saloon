import { useParams } from 'react-router';

export default function UserProfilePage(){
    // grab the parameters from the address bar/URL//
    const params = useParams();

    return <h1>UserProfile ID: {params.userId}</h1>;
};