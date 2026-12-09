import React, { useEffect, useState } from 'react'
import { Container, Card, Image, SimpleGrid,Badge, AspectRatio,Center,Button, Paper,Group, Title, Text } from '@mantine/core'

const imageBase = import.meta.env.BASE_URL;
const cardImages = [
  { name: 'photo1', src: `${imageBase}images/photo (1).png` },
  { name: 'photo2', src: `${imageBase}images/photo (15).png` },
  { name: 'photo3', src: `${imageBase}images/photo (16).png` },
  { name: 'photo4', src: `${imageBase}images/photo (17).png` },
  { name: 'photo5', src: `${imageBase}images/photo (18).png` },
  { name: 'photo6', src: `${imageBase}images/photo (19).png` },
  { name: 'photo7', src: `${imageBase}images/photo (20).png` },
  { name: 'photo8', src: `${imageBase}images/photo (21).png` },
  { name: 'photo9', src: `${imageBase}images/photo (22).png` },
  { name: 'photo10', src: `${imageBase}images/photo (23).png` },
  { name: 'photo11', src: `${imageBase}images/photo (24).png` },
  { name: 'photo12', src: `${imageBase}images/photo (25).png` },
  { name: 'photo14', src: `${imageBase}images/photo (26).png` },
  { name: 'photo15', src: `${imageBase}images/photo (27).png` },
  { name: 'photo16', src: `${imageBase}images/photo (28).png` },
  { name: 'photo17', src: `${imageBase}images/photo (29).png` },
  { name: 'photo18', src: `${imageBase}images/photo (30).png` },
  { name: 'photo19', src: `${imageBase}images/photo (31).png` },
];

console.log('BASE URL:', imageBase);
console.log('IMAGE URL:', cardImages[0].src);



export default function Game() {
  
  const image = `${imageBase}images/photo (14).png`;
  const [card, setCard] = useState([]);
  const [selectCard, setSelectCard] = useState([]);
  const [turn , setTurn ] = useState(0);
  const [isChecked , setIsChecked] = useState(false)

  
  useEffect(() => {
  cardImages.forEach((item) => {
    const img = new window.Image();
    img.src = item.src;
  });
  }, []);


  const beginGame = () => {
    const duplicated = [...cardImages, ...cardImages]
    .sort(() => Math.random() - 0.5)
    .map((item, index) => ({
      ...item, 
      id: index,
      isFlipped: false,
      isMatched: false
    }));

    setCard(duplicated)
    setSelectCard([]);
    setTurn(0);
    setIsChecked(false);

  }




  useEffect(() => {
    beginGame()
  }, []);





  const handleCardClick = (clikedCard) => {
    if(isChecked || clikedCard.isFlipped || clikedCard.isMatched || selectCard.length >= 2){
      return;
    }

    setCard((prev) => 
     prev.map((card) => 
    card.id === clikedCard.id ? {...card, isFlipped: true} : card)
    );

    setSelectCard((pre) => [...pre, clikedCard]);
  };



  useEffect(() => {
    if(selectCard.length === 2){
      setIsChecked(true);
      setTurn((prev) => prev + 1);

      const [first, second] = selectCard;
      if(first.name === second.name){
        setCard((preCard) => 
        preCard.map((card) => 
        card.name === first.name ? {...card, isMatched: true}: card)
      );

      setSelectCard([]);
      setIsChecked(false)
    }

    else 

    {
      setTimeout(() => {
        setCard((preCards) => 
        preCards.map((card) => 
        card.id === first.id || card.id === second.id
        ?
        {...card, isFlipped: false}
        : card
        )
     );

      setSelectCard([]);
      setIsChecked(false)
      }, 1000);
    }
    }

  }, [selectCard])


 const isWonGame = card.length > 0 && card.every((card) => card.isMatched);
  return (

       <Container 
        size={'gl'} 
        bg={''}
        withBorder
        shadow='gl' 
        my={'md'} 
       >
       
       <Paper
        p="md"
        radius="lg"
        shadow="sm"
        withBorder
        bg="#F1F5F9"
        my="sm"
       >

       <Group justify="space-between" align="center">

       <Group gap="sm">
        <Center
          w={45}
          h={45}
          bg="#DBEAFE"
          style={{ borderRadius: 10 }}
        >
          <Text size="xl">🧠</Text>
        </Center>

          <div>
           <Title order={2} c="dark.8">
                 Mind Match
            </Title>

            <Text size="xs" c="dimmed">
                Test Your Memory!
            </Text>
          </div>
        </Group>

   
       <Group gap="sm">

       <Paper
        px="md"
        py={5}
        radius="md"
        bg="#DBEAFE"
       >
        <Text size="xs" c="blue.8" fw={700}>
          MOVES
        </Text>

        <Title order={3} c="blue.8" ta="center">
          {turn}
        </Title>
       </Paper>

       <Button
        color="teal"
        radius="md"
        onClick={beginGame}
       >
            ↻ Restart
       </Button>

      </Group>
 
      </Group>

      </Paper>

      {
        isWonGame 
      ? 
      (

      <Paper
        withBorder
        p="xl"
        mb="lg"
        radius="lg"
        bg="#FFECCB"
        shadow="md"
      >
      <Center>
        <Title order={1} c="orange">
              🏆
        </Title>
      </Center>

      <Title
        order={2}
        ta="center"
        c="green"
        mt="sm"
      >
        You Did It!
      </Title>

      <Text
        ta="center"
        fw={700}
        mt="xs"
        size="lg"
      >
        Congratulations!
      </Text>

      <Text
        ta="center"
        c="dimmed"
        mt="xs"
      >
        You've successfully matched all the cards.
        Great job!
      </Text>

      <Center mt="lg">
        <Badge
          color="green"
          size="lg"
          variant="light"
        >
          GAME COMPLETED
        </Badge>
      </Center>

      <Center mt="lg">
        <Button
          color="teal"
          radius="md"
          onClick={beginGame}
        >
          Play Again ↻
        </Button>
       </Center>
      </Paper>
     ) 
     : 
     (

      <SimpleGrid 
       p={'md'}
       radius=''
       m={'sm'}
       cols={{base: 3, sm: 4, md: 6, lg: 9}} spacing={'md'}>
       {card.map((card) => {
          const isReveal = card.isFlipped || card.isMatched;
          return (
            <Card
             p={0}
             h={110}
             w={110}
             key={card.id}
             shadow='sm'
             radius={'md'}
             withBorder
             onClick={() => handleCardClick(card)}
             style={{
              cursor: isReveal ? 'default' : 'pointer',
              backgroundColor: card.isMatched
              ? '#689D4B'
              : isReveal
              ? '#FEFAF3'
              : 'blue',
              transition: 'transform 0.2s ease, background-color: 0.3s ease',
              userSelect: 'none',
             }}
            >
              <Center h={'100%'} m={0}>
                {isReveal ? (
                   <Image 
                   src={card.src}
                   w={'100%'}
                   h={'100%'}
                   fit="cover"
                  />
                ) : (
                   <Image 
                   src={image}
                   w={'100%'}
                   h={'100%'}
                   fit='cover'
                  />
              )
              
                }
              </Center>
            </Card>
          )
        })}

       </SimpleGrid>

       )}
       </Container>
       )
      }




