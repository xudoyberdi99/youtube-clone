import { Category,Vedios} from '../index'
import { Stack,Box,Container, Typography} from '@mui/material'
import { useState,useEffect } from 'react'
import {colors} from '../../constants/colors'
import { ApiService } from '../../service/api.service'


const Main = () => {
	const [videos, setVideos] = useState([])
	const [selectedCategory, setSelectedCategory] = useState('New')

	
	const handleCategoryChange = (category) => {
		setSelectedCategory(category)
	}
	
	useEffect(() => {
		const getData = async () => {
			try {
				const Object = await ApiService.fetching(`search?part=snippet&q=${selectedCategory}&maxResults=50`)
				setVideos(Object.items)
			} catch (error) {
				console.error('Error fetching data:', error)
			}
		}

		getData()
	},[selectedCategory])

	return (
		<Stack>
			<Category handleCategoryChange={handleCategoryChange} selectedCategory={selectedCategory}/>
			<Box p={2} sx={{ height: '90vh'}}>
				<Container maxWidth={'90%'}>
					<Typography variant='h4' fontWeight='bold' mb={2} >
						{selectedCategory} <span style={{ color:colors.secondary}}>videos</span>
					</Typography>
					<Vedios videos={videos} />
				</Container>
			</Box>
		</Stack>
	)
}

export default Main