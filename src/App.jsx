import { Box, CardMedia, Link, Typography } from "@mui/material";
import ButtonAppBar from "./ButtonAppBar";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { useState } from "react";
import React from "react";
import ReactPlayer from "react-player";
import movies from "./data/movies.json"


function App() {
  function MovieCard({
    imdbId,
    title,
    year,
    rating,
    imageUrl,
    description,
    vidlink,
  }) {
    const [isFlipped, setIsFlipped] = useState(false);
    const handleEnterCard = () => {
      setIsFlipped(true);
    };
    const handleLeaveCard = () => {
      setIsFlipped(false);
    };
    return (
      <Box
        sx={{
          width: 300,
          cursor: "pointer",
          perspective: "1000px",
        }}
        onMouseEnter={handleEnterCard}
        onMouseLeave={handleLeaveCard}
      >
        <Box
          sx={{
            position: "relative",
            transformStyle: "preserve-3d",
            transition: "transform 0.5s ease",
            height: 625,
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          <Card
            variant="outlined"
            sx={{
              minWidth: 250,
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              overflow: "hidden",
              width: 300,
              borderRadius: 2,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <CardMedia component="img" height="194" image={imageUrl} />
            <CardContent>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                {title}
              </Typography>
              <Stack spacing={1}>
                <Rating
                  name="half-rating-read"
                  defaultValue={rating}
                  precision={0.25}
                  readOnly
                />
              </Stack>
              <Typography variant="body2" color="text.secondary">
                {year}
              </Typography>
              <Typography>{description}</Typography>
            </CardContent>
          </Card>
          <Card
            variant="outlined"
            sx={{
              position: "absolute",
              inset: 0,
              backfaceVisibility: "hidden",
              overflow: "hidden",
              borderRadius: 2,
              transform: "rotateY(180deg)",
            }}
          >
            <Box sx={{ width: "100%", height: 200 }}>
              {vidlink ? (
                <ReactPlayer src={vidlink} width="100%" height="100%" />
              ) : (
                <Typography sx={{ color: "white", p: 2 }}>
                  No Trailer Available
                </Typography>
              )}
            </Box>
            <CardContent>
              <Typography
                variant="subtitle2"
                sx={{ color: "black", fontWeight: 700 }}
              >
                Trailer Preview
              </Typography>
              <Typography variant="body2" sx={{ color: "black" }}>
                Click the thumbnail to play
              </Typography>
            </CardContent>
            <CardActions>
              <Button variant="contained">
                <Link
                  href={"https://www.imdb.com/title/" + imdbId}
                  target="_blank"
                  sx={{ color: "white" }}
                >
                  View on IMDB
                </Link>
              </Button>
            </CardActions>
          </Card>
        </Box>
      </Box>
    );
  }

  return (
    <>
      <ButtonAppBar name="Movie Gallery"></ButtonAppBar>
      <Box
        component="main"
        sx={{ maxWidth: 960, mx: "auto", p: 1, textAlign: "center" }}
      >
        <div style={{ padding: 16 }}>
          <Typography variant="h4" gutterBottom sx={{color: "white"}}>
            Browse Movies
          </Typography>
          <Typography variant="body1" color="text.secondary"></Typography>
        </div>
        <Box
          aria-label="movie list"
          textAlign="left"
          sx={{ display: "flex", flexDirection: "row", flexWrap: "wrap" }}
        >
          {movies.map((m) => (
            <Box
              key={m.imdbId}
              sx={{ p: 1, width: { xs: "100%", sm: "50%", md: "30%" } }}
            >
              <MovieCard {...m} />
            </Box>
          ))}
        </Box>
      </Box>
    </>
  );
}

export default App;
