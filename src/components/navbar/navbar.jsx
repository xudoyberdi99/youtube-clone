// import {useParams} from 'react-router-dom'
import {Box,Stack} from '@mui/material'
import {colors} from '../../constants/colors'
import logo from '../../img/youtubeLogo.jpg'
import {Link} from 'react-router-dom'
import SearchBar from '../search-bar/search-bar'

const Navbar = () => {
	return (
		<Stack direction={"row"} alignItems="center" p={2} sx={{position: 'sticky', zIndex:999, background: colors.primary, top: 0, justifyContent: 'space-between'}}>
			<Link to={'/'}>
				<img src={logo} alt="logo" height={30}/>
			</Link>
			<SearchBar/>
			<Box />
		</Stack>
		
	)
}

export default Navbar