// promise code

const cookeAsync = (food: string): Promise<string> => {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (food === "") {
				reject(new Error("Food not provided"))
				return
			}
			resolve(`Cooked ${food}`)
		})
	})
}

// cookeAsync("rice")
// 	.then((rice) => {
// 		console.log(rice)
// 		return cookeAsync("Chicken")
// 	})
// 	.then((chicken) => {
// 		console.log(chicken)
// 		return cookeAsync("dal")
// 	})
// 	.then((dal) => {
// 		console.log(dal)
// 	})
// 	.catch((error) => console.log(error.message))

// cookeAsync("")
// 	.then((result) => console.log(result))
// 	.catch((error) => console.log(error.message))

// async

const makeLunch = async () => {
	try {
		const rice = await cookeAsync("rice")
		console.log(rice)

		const chicken = await cookeAsync("chicken")
		console.log(chicken)

		const dal = await cookeAsync("dal")
		console.log(dal)

		const nothing = await cookeAsync("")
		console.log(nothing)
	} catch (error: any) {
		console.log(error.message)
	}
}
makeLunch()
