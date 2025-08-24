import { Stack,Box } from '@mui/material'
import { VedioCard,ChannelCard,Loader } from '../index'


const Vedios = ({videos}) => {
	if (!videos.length) return <Loader />
	return (
		<Stack width={'100%'} direction={'row'} flexWrap={'wrap'} justifyContent={'start'} alignItems={'center'} gap={2}>
			{
				videos.map((item,idx) => (
						<Box key={item.id.videoId || item.id.channelId || idx}>
							{item.id.videoId && <VedioCard video={item} />}
							{item.id.channelId && <ChannelCard video={item} />}
						</Box>
				))
			}
		
		</Stack>
	)
}

export default Vedios