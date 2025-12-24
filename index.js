// 1-misol

// function longestPalindromicSubsting(s) {
// 	if (!s) return ''
// 	let start = 0,
// 		end = 0

// 	for (let i = 0; i < s.length; i++) {
// 		const len = Math.max(expand(i, i), expand(i, i + 1))
// 		if (len > end - start) {
// 			start = i - Math.floor((len - 1) / 2)
// 			end = i + Math.floor(len / 2)
// 		}
// 	}

// 	function expand(left, right) {
// 		while (left >= 0 && right < s.length && s[left] === s[right]) {
// 			left--
// 			right++
// 		}
// 		return right - left - 1
// 	}

// 	return s.substring(start, end + 1)
// }

// console.log(longestPalindromicSubsting('babad')) // "bab" yoki "aba"

// 2-misol

// function rotateArray(array, number) {
// 	let rotated = array.splice(0, number)
// 	array.push(...rotated)
// 	return array
// }

// console.log(rotateArray([1, 2, 3, 4, 5], 2))

// 3-misol

// function twoSum(array, number) {
// 	let newArray = []
// 	for (let i = 0; i < array.length - 1; i++) {
// 		for (let j = i + 1; j < array.length; j++) {
// 			if (array[i] + array[j] === number) newArray.push([i, j])
// 		}
// 	}
// 	return newArray
// }

// console.log(twoSum([1, 2, 3, 4, 5, 6, 7, 8], 10))

// 4-misol

// function sumCheck(array, number) {
// 	if (array.reduce((a, b) => a + b, 0) === number) return true
// 	return false
// }

// console.log(sumCheck([1, 2, 3, 4], 10))

// 5-misol

// function differentsOfArray(array1, array2) {
// 	let result = [...array1, ...array2]

// 	result = result.filter(
// 		item => result.indexOf(item) === result.lastIndexOf(item)
// 	)

// 	return result
// }

// console.log(differentsOfArray([2, 4, 1], [2, 3, 8]))

// 6-misol

// function mostFrequentElement(array) {
// 	const obj = array.reduce((obj, item) => {
// 		obj[item] = (obj[item] || 0) + 1
// 		return obj
// 	}, {})

// 	let maxCount = 0
// 	let resultKey = null

// 	for (const key in obj) {
// 		if (obj[key] > maxCount) {
// 			maxCount = obj[key]
// 			resultKey = key
// 		}
// 	}
// 	return Number(resultKey)
// }

// console.log(mostFrequentElement([2, 4, 2, 1, 4, 2]))

// 7-misol

// function incrementDigits(str) {
// 	let newStr = ''
// 	for (let i = 0; i < str.length; i++) {
// 		if (!isNaN(str[i]) && str[i] !== ' ') {
// 			newStr += String(Number(str[i]) + 1)
// 		} else {
// 			newStr += str[i]
// 		}
// 	}
// 	return newStr
// }

// console.log(incrementDigits('ascf1452'))

// 8-misol

// function longestIncreasingSubarray(arr) {
// 	let maxLength = 1
// 	let currentLength = 1
// 	let startIndex = 0
// 	let maxStartIndex = 0

// 	for (let i = 1; i < arr.length; i++) {
// 		if (arr[i] > arr[i - 1]) {
// 			currentLength++
// 		} else {
// 			currentLength = 1
// 			startIndex = i
// 		}

// 		if (currentLength > maxLength) {
// 			maxLength = currentLength
// 			maxStartIndex = startIndex
// 		}
// 	}

// 	return arr.slice(maxStartIndex, maxStartIndex + maxLength)
// }

// console.log(longestIncreasingSubarray([1, 2, 2, 3, 4, 1, 2, 3, 4, 5]))

// 9-misol

// function countOccurrences(array) {
// 	const obj = array.reduce((obj, item) => {
// 		obj[item] = (obj[item] || 0) + 1
// 		return obj
// 	}, {})
// 	return obj
// }

// console.log(countOccurrences([1, 2, 2, 3, 4, 5, 8, 9, 6, 4]))

// 10-misol

// function matrixSum(array) {
// 	let newArray = array.flat(Infinity)
// 	let sum = newArray.reduce((a, b) => a + b, 0)
// 	return sum
// }

// console.log(
// 	matrixSum([
// 		[1, 2, 3],
// 		[4, 5, 6],
// 		[7, 8, 9],
// 	])
// )
