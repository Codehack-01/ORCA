import React from 'react'
import { dexscreenBlack, dextool, pumpfunlogo, raydium, dextool2, arrow, arrow2 } from '../assets/jpegs';
import { twitter, telegram } from '../assets/icons';
import { memeart } from '../assets/jpegs';
import Card from '../components/Card';
import { motion } from 'framer-motion';
import { fadeIn } from '../variants';

const Roadmap = () => {
  return (
    <div id='roadmap'>
      <div className=' bg-[#f1d382] '>
          <div className='relative container p-6 mx-auto'>
            <div className='justify-center items-center pt-4 flex'>
              <div>
                <h1 className='text-6xl  md:text-8xl text-black text-center'>ROADMAP</h1>
                {/* <p className='text-white text-xl font-semibold text-center'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos incidunt fugit odit repudiandae ex hic eum possimus eveniet, dolore tempore.</p> */}
              </div>

            </div>

            <div className='xl:mx-[20%] pt-8 '>
              <div>
                <div className='hidden md:flex'>
                <motion.div 
                variants={fadeIn('right', 0.5)}
                initial='hidden'
                whileInView={"show"}
                viewport={{once: false, amount: 0.7}}
                className=''>
                <Card
                 title="1"
                 cardtitle="pre-Launch: Website Development"
                 header="Website Creation: "
                 descriptionone=" Develop and launch the Noody website for purchasing and accessing Noody."
                 header2="CA Acquisation: "
                 descriptiontwo="Obtain a Contract Address (CA) as soon as the website is live."
                //  imageUrl="https://via.placeholder.com/150"
                >
                </Card>
                
                </motion.div>
                </div>

                <div className='flex md:hidden'>
                <motion.div 
                variants={fadeIn('up', 0.5)}
                initial='hidden'
                whileInView={"show"}
                viewport={{once: false, amount: 0.7}}
                className=''>
                <Card
                 title="1"
                 cardtitle="pre-Launch: Website Development"
                 header="Website Creation: "
                 descriptionone=" Develop and launch the Noody website for purchasing and accessing Noody."
                 header2="CA Acquisation: "
                 descriptiontwo="Obtain a Contract Address (CA) as soon as the website is live."
                //  imageUrl="https://via.placeholder.com/150"
                >
                </Card>
                
                </motion.div>
                </div>
                
                
                {/* <div className='flex lg:pl-40 z-10 '>
                  <img src={arrow2}  alt="" className='w-[100px]'/>
                </div> */}

                <div className='hidden md:flex justify-end'>
                <motion.div 
                variants={fadeIn('left', 0.5)}
                initial='hidden'
                whileInView={"show"}
                viewport={{once: false, amount: 0.7}}
                className='flex justify-end z-10  pt-4 '>
                  <Card
                  title="2"
                  cardtitle="Launch: Global Campaign and Community Engagement"
                  header="Photo Campaign: "
                  descriptionone=" Team members and participating members take pictures with their favorite noodles at iconic places. Share these on X and Instagram."
                  header2="Social Media Blitz: "
                  descriptiontwo="Launch aggressive campaigns on X, TikTok, Instagram, Telegram, and Facebook to attract new crypto enthusiasts.
"
                  //  imageUrl="https://via.placeholder.com/150"
                  >
                  </Card>
                </motion.div>
                </div>

                <div className='flex md:hidden'>
                <motion.div 
                variants={fadeIn('up', 0.5)}
                initial='hidden'
                whileInView={"show"}
                viewport={{once: false, amount: 0.7}}
                className='flex justify-end  '>
                  <Card
                  title="2"
                  cardtitle="Launch: Global Campaign and Community Engagement"
                  header="Photo Campaign: "
                  descriptionone=" Team members and participating members take pictures with their favorite noodles at iconic places. Share these on X and Instagram."
                  header2="Social Media Blitz: "
                  descriptiontwo="Launch aggressive campaigns on X, TikTok, Instagram, Telegram, and Facebook to attract new crypto enthusiasts.
"
                  //  imageUrl="https://via.placeholder.com/150"
                  >
                  </Card>
                </motion.div>
                </div>
                
                <div className='hidden md:flex'>
                <motion.div
                variants={fadeIn('right', 0.5)}
                initial='hidden'
                whileInView={"show"}
                viewport={{once: false, amount: 0.7}}>
                <Card
                 title="3"
                 cardtitle="Growth: Influencer Partnerships and Challenges"
                 header="Influencer Collaboration: "
                 descriptionone=" Engage with crypto influencers and TikTok personalities to promote Noody."
                 header2="Hashtag and Ticker Challenge: "
                 descriptiontwo="Encourage users to post their Noody photos with #NoodyPics on Instagram with the ticker $Noody"
                //  imageUrl="https://via.placeholder.com/150"
                >
                </Card>

                </motion.div>
                </div>

                <div className='flex md:hidden'>
                <motion.div
                variants={fadeIn('up', 0.5)}
                initial='hidden'
                whileInView={"show"}
                viewport={{once: false, amount: 0.7}}>
                <Card
                 title="3"
                 cardtitle="Growth: Influencer Partnerships and Challenges"
                 header="Influencer Collaboration: "
                 descriptionone=" Engage with crypto influencers and TikTok personalities to promote Noody."
                 header2="Hashtag and Ticker Challenge: "
                 descriptiontwo="Encourage users to post their Noody photos with #NoodyPics on Instagram with the ticker $Noody"
                //  imageUrl="https://via.placeholder.com/150"
                >
                </Card>

                </motion.div>
                </div>


                <div className='hidden md:flex justify-end'>
                <motion.div 
                variants={fadeIn('left', 0.5)}
                initial='hidden'
                whileInView={"show"}
                viewport={{once: false, amount: 0.7}}
                className='flex justify-end pt-4'>
                <Card
                 title="4"
                 cardtitle="Milestone: Member Meetups"
                 header="Exclusive Meetups: "
                 descriptionone=" Arrange member-only meetups once a certain market cap is reached."
                 
                //  imageUrl="https://via.placeholder.com/150"
                >
                </Card>
                </motion.div>
                </div>

                <div className='flex md:hidden '>
                <motion.div 
                variants={fadeIn('up', 0.5)}
                initial='hidden'
                whileInView={"show"}
                viewport={{once: false, amount: 0.7}}
                className='flex justify-end'>
                <Card
                 title="4"
                 cardtitle="Milestone: Member Meetups"
                 header="Exclusive Meetups: "
                 descriptionone=" Arrange member-only meetups once a certain market cap is reached."
                 
                //  imageUrl="https://via.placeholder.com/150"
                >
                </Card>
                </motion.div>
                </div>
                
                <div className='hidden md:flex'>
                <motion.div
                variants={fadeIn('right', 0.5)}
                initial='hidden'
                whileInView={"show"}
                viewport={{once: false, amount: 0.7}}>
                <Card
                 title="5"
                 cardtitle="Vision: Make Solana Great Again"
                 header="Trusted Coin: "
                 descriptionone=" Acknowledge the current issues with scams on Solana and aim to become the savior—the people's coin that you can trust."
                 header2="Goal: "
                 descriptiontwo="MAKE SOLANA GREAT AGAIN."
                //  imageUrl="https://via.placeholder.com/150"
                >
                </Card>
                </motion.div>
                </div>

                <div className='flex md:hidden'>
                <motion.div
                variants={fadeIn('up', 0.5)}
                initial='hidden'
                whileInView={"show"}
                viewport={{once: false, amount: 0.7}}>
                <Card
                 title="5"
                 cardtitle="Vision: Make Solana Great Again"
                 header="Trusted Coin: "
                 descriptionone=" Acknowledge the current issues with scams on Solana and aim to become the savior—the people's coin that you can trust."
                 header2="Goal: "
                 descriptiontwo="MAKE SOLANA GREAT AGAIN."
                //  imageUrl="https://via.placeholder.com/150"
                >
                </Card>
                </motion.div>
                </div>

                
              </div>

              
              
              
            </div>
          </div>
        </div>
    </div>
  )
}

export default Roadmap