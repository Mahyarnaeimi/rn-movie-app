import { View, Image, Text, FlatList, useWindowDimensions, ActivityIndicator } from 'react-native'
import { images } from '@/constants/images'
import React, { useState, useEffect } from 'react'
import MovieCard from '@/components/MovieCard'
import { useFetch } from '@/services/useFetch'
import { fetchMovies } from '@/services/api'
import { icons } from '@/constants/icons'
import SearchBar from '@/components/SearchBar'
import { useLocalSearchParams } from 'expo-router'

const NUM_COLUMNS = 3;
const HORIZONTAL_PADDING = 20;
const GAP = 20;

export default function Search() {
  const { query } = useLocalSearchParams<{ query?: string }>();
  const [searchQuery, setSearchQuery] = useState('');
  const { width: screenWidth } = useWindowDimensions();

  useEffect(() => {
    if (query) {
      setSearchQuery(query);
    }
  }, [query]);

  const availableWidth = screenWidth - (HORIZONTAL_PADDING * 2);
  const cardWidth = (availableWidth - (GAP * (NUM_COLUMNS - 1))) / NUM_COLUMNS;

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(
    () => fetchMovies({ query: searchQuery }),
    searchQuery.trim().length > 0,
    [searchQuery]
  );

  return (
    <View className='flex-1 bg-primary'>
      <Image
        source={images.bg}
        style={{ width: screenWidth, height: screenWidth * 1.2 }}
        className="absolute top-0 z-0"
        resizeMode="cover"
      />

      <FlatList
        data={movies}
        renderItem={({ item }) => <MovieCard {...item} />}
        keyExtractor={(item) => item.id.toString()}
        className="px-5"
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: "space-between",
          marginVertical: 16,
          marginBottom: 10,
        }}
        ListHeaderComponent={
          <>
            <View className='w-full flex-row justify-center mt-20 item-center'>
              <Image source={icons.logo} className='w-12 h-10' />
            </View>

            <View className='my-5 text-white'>
              <SearchBar
                placeholder='Search moives ...'
                value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
                onPress={() => { }} />
            </View>
            {moviesLoading && (
              <ActivityIndicator size="large" color="#0000ff" className='my-3' />
            )}
            {moviesError && (
              <Text className="text-red-500 px-5 my-3">
                Error: {moviesError.message}
              </Text>
            )}

            {!moviesLoading && !moviesError && searchQuery.trim() && (movies?.length ?? 0) > 0 && (
              <Text className='text-xl text-white font-bold'>
                Search resualt for{' '}
                <Text className='text-accent'>{searchQuery}</Text>
              </Text>
            )}
          </>
        }

        ListEmptyComponent={
          !moviesLoading && !moviesError ? (
            <View className='mt-10 px-5'>
              <Text className='text-center text-gray-500'>
                {searchQuery.trim() ? "No movies found" : "Start typing to search for movies"}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  )
}
