import axios from 'axios'

const BASE_URL = 'https://youtube-v31.p.rapidapi.com'

const options = {
	method: 'GET',
	hostname: 'youtube-v31.p.rapidapi.com',
	port: null,
	// path: '?q=music&part=snippet%2Cid&regionCode=US&maxResults=50&order=date',
	headers: {
		'x-rapidapi-key': '1f0418d170msh311595ffd8e46d7p132e8ejsn93139b4db338',
		'x-rapidapi-host': 'youtube-v31.p.rapidapi.com'
	}
}

export const ApiService = {
	async fetching(url) {
		const response = await axios.get(`${BASE_URL}/${url}`, options)
		return response.data
}
}