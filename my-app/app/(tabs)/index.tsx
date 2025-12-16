import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, FlatList, Image, ScrollView, View, Text, useWindowDimensions } from "react-native";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import SearchBar from "@/components/SearchBar";
import { fetchMovies } from "@/services/api";
import { useFetch } from "@/services/useFetch";
import MovieCard from "@/components/MovieCard";

const NUM_COLUMNS = 3;
const HORIZONTAL_PADDING = 20; 
const GAP = 20;

export default function Index() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const { width: screenWidth } = useWindowDimensions();

  const availableWidth = screenWidth - (HORIZONTAL_PADDING * 2);
  const cardWidth = (availableWidth - (GAP * (NUM_COLUMNS - 1))) / NUM_COLUMNS;

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError,
  } = useFetch(() => fetchMovies({ query: "" }));

  return (
    <View className="flex-1 bg-primary">
      <Image
        source={images.bg}
        style={{ width: screenWidth, height: screenWidth * 1.2 }}
        className="absolute top-0 z-0"
        resizeMode="cover"
      />
      <ScrollView
        className="flex-1 px-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}
      >
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

        {moviesLoading ? (
          <ActivityIndicator
            size="large"
            color="#0000ff"
            className="mt-10 self-center"
          />
        ) : moviesError ? (
          <Text className="text-white">Error: {moviesError?.message}</Text>
        ) : (
          <View className="flex-1 mt-5 w-full">
            <SearchBar
              placeholder="Search for a movie"
              value={searchQuery}
              onChangeText={(text: string) => setSearchQuery(text)}
              onPress={() => router.push(`/search?query=${encodeURIComponent(searchQuery)}`)}
            />
            <>
              <Text className="text-lg text-white font-bold mt-5 mb-3 self-start">Latest Movies</Text>
            </>

            <FlatList
              data={movies}
              renderItem={({ item }) => <MovieCard {...item} width={cardWidth} />}
              keyExtractor={(item) => item.id.toString()}
              numColumns={3}
              columnWrapperStyle={{
                justifyContent: "space-between",
                marginBottom: 10,
              }}
              className="mt-2 pb-32"
              scrollEnabled={false}
            />

          </View>
        )}
      </ScrollView>
    </View>
  );
}
