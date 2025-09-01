document.addEventListener('DOMContentLoaded', () => {
    const questions = [
        // Topic 1: Education & Learning
        {
            question: "How has technology changed the way we learn?",
            answer: "Technology has completely revolutionised education. In the past, learning was largely confined to classrooms and textbooks, but now, information is literally at our fingertips. Online courses, educational apps, and platforms like YouTube allow people to learn almost anything, at any time, and from anywhere. This has democratised education, making it more accessible to a wider population. For instance, someone in a remote village can now learn a new skill from a top university lecturer. That said, it also requires a great deal of self-discipline, and it can sometimes lack the personalised interaction of a traditional classroom setting."
        },
        {
            question: "What are the advantages and disadvantages of online learning?",
            answer: "The main advantage of online learning is its flexibility and accessibility. Students can study at their own pace and from anywhere in the world, which is perfect for people with jobs or family commitments. It's also often more affordable than traditional courses. However, the disadvantages are significant. Online learning can be isolating, as it lacks face-to-face interaction with peers and instructors. It also requires strong self-motivation, and there's a higher risk of distraction at home. Technical issues can also disrupt the learning process."
        },
        {
            question: "Do you think it's important for children to learn to play a musical instrument?",
            answer: "Absolutely, I think it's very important. Learning a musical instrument is about much more than just music; it teaches discipline, patience, and perseverance. The process of mastering a piece of music builds confidence and a sense of achievement. Additionally, it can improve cognitive skills, such as memory and concentration, and it provides a wonderful creative outlet for children. It's a skill that can be enjoyed for a lifetime, whether they become a professional musician or just play for pleasure."
        },
        {
            question: "How can parents encourage their children to read more books?",
            answer: "Parents can encourage reading by making it a fun and regular activity. They could start by reading to their children from a very young age and having a dedicated reading time before bed. It's also helpful to let children choose their own books based on their interests, rather than forcing them to read certain genres. Taking them to a library or a bookstore can make it feel like an exciting adventure. Finally, and most importantly, parents should lead by example by showing that they also enjoy reading."
        },
        {
            question: "What are the benefits of studying abroad?",
            answer: "Studying abroad offers a multitude of benefits. It provides students with a chance to immerse themselves in a new culture, which broadens their perspective and makes them more open-minded. It's also an excellent way to improve language skills and develop independence and self-reliance. Professionally, having international experience on a CV can make a candidate more attractive to employers who value global awareness and adaptability. On top of that, it's an opportunity to build a global network of friends and contacts."
        },

        // Topic 2: Work & Career
        {
            question: "What are the most important factors when choosing a job?",
            answer: "I believe the most important factors are job satisfaction and work-life balance. While salary is definitely important, feeling passionate about what you do and having enough time for your personal life, family, and hobbies can lead to greater long-term happiness. Other key factors include opportunities for professional development, a positive work environment, and a clear career path. A supportive team and good leadership also play a huge role in job satisfaction."
        },
        {
            question: "Do you think it's better to work for a big company or a small company?",
            answer: "Both have their advantages. Working for a large company often means more stability, a structured career path, and better benefits. You also get to work on large-scale projects and collaborate with many different departments. On the other hand, working for a small company, especially a startup, can offer more opportunities for rapid growth and a greater sense of responsibility. Your work has a more direct impact on the company's success, and the environment is often more flexible and tight-knit. It really depends on a person's personality and career goals."
        },
        {
            question: "What skills are essential for a successful career in the future?",
            answer: "Besides technical skills, which can change rapidly, I think soft skills will become even more crucial. These include critical thinking, problem-solving, and adaptability. With the rise of AI, tasks that can be automated will be, so skills that require creativity and human-to-human interaction will be highly valued. Communication, collaboration, and emotional intelligence are also vital for navigating a complex work environment. Continuous learning is another essential skill to stay relevant in a fast-paced world."
        },
        {
            question: "How has technology changed the way we work?",
            answer: "Technology has fundamentally transformed the workplace. It has enabled remote work, allowing people to be productive from anywhere, and has improved communication through tools like video conferencing and instant messaging. Automation has also streamlined many processes, freeing up employees to focus on more complex tasks. However, it can also lead to an 'always-on' culture, where the line between work and personal life becomes blurred, and it creates a new set of challenges like data security and digital fatigue."
        },
        {
            question: "Is it a good idea for young people to do part-time jobs while they are studying?",
            answer: "Yes, I think it's an excellent idea. A part-time job teaches young people valuable skills that they can't learn in a classroom, such as time management, responsibility, and communication with colleagues and customers. It also gives them a sense of financial independence and helps them appreciate the value of money. While it can be challenging to balance work and studies, the experience gained is often invaluable for their future career prospects and personal development."
        },

        // Topic 3: Environment & Society
        {
            question: "Do you think social media has a positive or negative impact on society?",
            answer: "That's an interesting question. I'd say it's a bit of a double-edged sword. On one hand, social media has undoubtedly connected people globally, making it easier to share information and build communities. For example, it's been instrumental in raising awareness for important social causes. However, on the flip side, there are significant downsides. The constant pressure to present a 'perfect' life can lead to mental health issues, and the spread of misinformation can be incredibly damaging to society. So, while its potential for good is immense, its negative effects are equally considerable."
        },
        {
            question: "What are the main causes of global warming?",
            answer: "The primary cause of global warming is human activity, mainly the burning of fossil fuels like coal, oil, and gas for energy. This releases greenhouse gases, such as carbon dioxide, into the atmosphere, which trap heat and cause the planet's temperature to rise. Other significant contributors include deforestation, as forests absorb CO2, and certain industrial processes. The increased use of vehicles and intensive farming also play a role. It's a complex issue driven by a variety of interconnected factors."
        },
        {
            question: "How can we encourage more people to use public transportation?",
            answer: "One of the most effective ways is to make public transportation more convenient and reliable. This means investing in more frequent services, extending routes to cover more areas, and ensuring vehicles are clean and comfortable. Lowering the cost of tickets and offering special discounts for students or daily commuters could also encourage a shift from private cars. Additionally, creating dedicated bus lanes and promoting public transit through marketing campaigns can highlight the benefits, like reducing traffic congestion and air pollution."
        },
        {
            question: "What are the advantages and disadvantages of living in a big city?",
            answer: "Living in a big city certainly has its pros and cons. On the one hand, cities offer unparalleled opportunities in terms of careers, education, and entertainment. There's always something to do, and you're surrounded by diverse cultures and new ideas. On the other hand, the cost of living is often very high, and the pace of life can be incredibly stressful. Noise pollution, traffic, and overcrowding are also significant disadvantages that can affect people's quality of life. It’s a trade-off between convenience and a more peaceful lifestyle."
        },
        {
            question: "Do you believe that space exploration is a waste of money?",
            answer: "That's a very debated topic. While some people argue that the money spent on space exploration could be better used to solve problems on Earth, I tend to disagree. I believe space exploration is a critical investment in our future. It pushes the boundaries of scientific innovation, leading to new technologies that we use every day, such as GPS, weather forecasting, and even memory foam. Moreover, it inspires the next generation of scientists and engineers. It's not just about what we find in space, but what we discover about ourselves and our capabilities in the process. It represents a fundamental human drive to explore and understand the unknown."
        },

        // Topic 4: Hobbies & Free Time
        {
            question: "Do you think hobbies are important for people?",
            answer: "Yes, I think hobbies are incredibly important. They provide a vital escape from the stresses of daily life and work, allowing people to relax and recharge. Engaging in a hobby, whether it's painting, hiking, or playing an instrument, can give people a sense of purpose and accomplishment outside of their professional lives. Hobbies also offer opportunities to meet like-minded people and expand one's social circle, which is essential for mental well-being."
        },
        {
            question: "What are some popular hobbies in your country?",
            answer: "In my country, many people enjoy a mix of traditional and modern hobbies. Football is a national passion, so playing or watching matches is extremely popular. Hiking and cycling are also common, as people want to enjoy the beautiful scenery. For more relaxed activities, people love spending time at cafes, especially for the social aspect. Recently, there has been a rise in digital hobbies, such as online gaming and creating content for social media platforms, especially among young people."
        },
        {
            question: "How has technology affected people's hobbies?",
            answer: "Technology has both broadened and changed the nature of hobbies. On the one hand, it has made many hobbies more accessible; for example, you can learn to play the guitar with YouTube tutorials or find remote hiking trails with a GPS app. It's also created entirely new hobbies, like coding, podcasting, and drone photography. However, a downside is that many hobbies have become screen-based, which can sometimes reduce physical activity and real-world social interaction."
        },
        {
            question: "Is it better to have a variety of hobbies or to focus on one?",
            answer: "I think there are benefits to both approaches. Having a variety of hobbies keeps life interesting and prevents burnout. It allows you to develop a range of skills and provides different ways to relax. On the other hand, focusing on one hobby allows for a deeper level of mastery and expertise. It can be incredibly rewarding to become truly skilled at something. Ultimately, the best approach depends on a person's goals and personality; some people thrive on variety, while others prefer to specialize."
        },
        {
            question: "Do you think it's important to have a hobby that is different from your job?",
            answer: "Yes, I believe it's very important. Having a hobby that is different from your job provides a much-needed break from your professional identity and the demands of your work. It allows you to use different parts of your brain and can prevent mental fatigue. For example, a software developer might enjoy painting to engage their creative side, while a lawyer might take up hiking to de-stress and connect with nature. This kind of separation is crucial for maintaining a healthy work-life balance."
        },

        // Topic 5: Food & Health
        {
            question: "How important is it to eat healthy food?",
            answer: "Eating healthy food is extremely important for both physical and mental well-being. A balanced diet provides our bodies with the necessary nutrients to function properly, preventing a wide range of health issues like obesity, diabetes, and heart disease. Beyond physical health, a good diet can also improve our mood, energy levels, and concentration. It's the foundation of a healthy lifestyle and an investment in our future."
        },
        {
            question: "What are the benefits of traditional medicine compared to modern medicine?",
            answer: "The main benefit of traditional medicine is often its holistic approach. It tends to focus on the whole person—mind, body, and spirit—and aims to prevent illness by promoting overall balance and well-being. It often uses natural remedies with fewer side effects. However, modern medicine is superior in its ability to treat acute illnesses, perform life-saving surgeries, and provide evidence-based treatments. It relies on scientific research and technology, which makes it incredibly effective for many conditions that traditional medicine cannot cure."
        },
        {
            question: "Do you think people should rely on organic food?",
            answer: "I think choosing organic food can be a good choice, but it's not always necessary. Organic farming often has benefits for the environment because it avoids synthetic pesticides and fertilizers. Some people also believe that organic produce is more nutritious or tastes better. However, it is usually much more expensive, which makes it inaccessible for many people. Non-organic food is still perfectly safe to eat and provides essential nutrients. The key is to eat a variety of fruits and vegetables, regardless of whether they are organic or not."
        },
        {
            question: "What are some ways to encourage people to exercise more?",
            answer: "One way is to make exercise more enjoyable and accessible. Governments could invest in creating more public parks, cycling paths, and free outdoor gyms. Community groups could also organize free fitness classes or sports leagues to make it a social activity. It’s also about education—showing people that exercise isn't just about losing weight but about feeling better, having more energy, and reducing stress. Making it a small, manageable part of their daily routine, like taking the stairs instead of the elevator, can also help."
        },
        {
            question: "How has people's diet changed over the last few decades?",
            answer: "Over the last few decades, diets have become much more globalized. Thanks to international trade and media, people now have access to a wider variety of foods and cuisines from all over the world. However, there has also been a significant increase in the consumption of processed foods, fast food, and sugary drinks, which has contributed to rising health problems. On the other hand, there is also a growing awareness of healthy eating, with more people opting for plant-based diets or foods rich in nutrients."
        },

        // Topic 6: Transport & Travel
        {
            question: "What are the most popular tourist destinations in your country?",
            answer: "My country has many popular tourist destinations, ranging from historical cities to natural wonders. For instance, Hoan Kiem Lake in Hanoi is a popular spot for tourists and locals alike, while Ha Long Bay is famous for its stunning limestone karsts. Many people also visit the ancient town of Hoi An for its well-preserved architecture and unique atmosphere. Finally, the vibrant city of Ho Chi Minh City attracts visitors with its modern energy, delicious food, and historical landmarks."
        },
        {
            question: "What are the pros and cons of international travel?",
            answer: "International travel offers numerous benefits, such as broadening one's perspective, experiencing new cultures, and creating unforgettable memories. It can also be a great way to learn a new language and develop independence. However, it also has its downsides. It can be very expensive, and the logistics of planning a trip can be stressful. There's also the risk of getting sick or facing unexpected problems. Furthermore, air travel contributes significantly to carbon emissions, which is a concern for the environment."
        },
        {
            question: "Do you think space tourism is a good idea?",
            answer: "I believe space tourism is a very mixed bag. On the one hand, it's an exciting frontier that could push the boundaries of technology and inspire future generations. It's a testament to human ingenuity. However, the cost is astronomical, and many people argue that the money could be better spent on solving critical problems on Earth, such as poverty, disease, and climate change. There are also significant environmental concerns about the carbon footprint of space launches. It feels like a luxury for the ultra-rich while the rest of the world struggles with fundamental issues."
        },
        {
            question: "How can governments improve public transportation in big cities?",
            answer: "Governments can improve public transportation by making it more efficient and affordable. This includes investing in modern infrastructure, such as new subway lines or high-speed rail. Implementing smart technology for real-time tracking and ticketing can also enhance the user experience. Additionally, they should prioritize public transport on the roads by creating dedicated bus lanes to avoid traffic congestion. Lowering ticket prices or offering special passes could also encourage a shift from private vehicles to public transit."
        },
        {
            question: "Is it better to travel alone or with friends?",
            answer: "Both have unique benefits. Traveling alone is a great way to discover more about yourself. You can be completely flexible with your itinerary and are more likely to meet new people. It pushes you out of your comfort zone and helps you become more self-reliant. Traveling with friends, on the other hand, is a chance to create shared memories and have fun with people you know and trust. It can be less stressful, as you can share responsibilities like planning and booking, and it provides a support system."
        },

        // Topic 7: Media & Communication
        {
            question: "How has the internet changed the way people communicate?",
            answer: "The internet has fundamentally transformed how we communicate. Instant messaging, social media, and video calls have made it incredibly easy to connect with people all over the world, instantly and at a low cost. This has broken down geographical barriers and allowed us to stay in touch with friends and family from a distance. However, it has also led to a decline in face-to-face communication, and some people feel that online interactions can be less genuine and more superficial than traditional conversations."
        },
        {
            question: "Do you think people spend too much time on their phones?",
            answer: "Yes, I think many people spend an excessive amount of time on their phones. Our smartphones have become an integral part of our lives, and it's easy to lose track of time while scrolling through social media or watching videos. This constant connectivity can have a negative impact on our mental health, affecting our sleep patterns and our ability to focus. It can also reduce the quality of our real-life interactions, as people are often distracted by their phones even when they are with others."
        },
        {
            question: "What are the differences between reading a book and watching a movie?",
            answer: "The main difference lies in the level of imagination required. When you read a book, your mind creates the characters, settings, and events based on the author's descriptions. It's a very active and personal experience. In contrast, watching a movie is more passive, as all of the visual details are provided for you. While movies can be very immersive and visually stunning, they don't engage your imagination in the same way. Both are great forms of entertainment, but they offer very different experiences."
        },
        {
            question: "Do you think newspapers will disappear in the future?",
            answer: "I don't think they will completely disappear, but their role will certainly change. The internet has already made print newspapers less popular as people turn to online sources for instant news updates. In the future, I believe physical newspapers will become more of a niche product, perhaps focusing on high-quality analysis and long-form journalism, or serving as a hobby for those who prefer the traditional format. The digital revolution has made a significant impact on their business model, but I think they will adapt rather than vanish entirely."
        },
        {
            question: "How has technology changed the music industry?",
            answer: "Technology has had a massive impact on the music industry. It has made music more accessible than ever before through streaming services like Spotify and Apple Music, which has fundamentally changed how people consume music. It's also made it easier for independent artists to produce and distribute their own music without needing a record label. On the other hand, it has made it harder for artists to make a living from album sales, and the rise of digital piracy has been a huge challenge for the industry."
        },
        
        // Topic 8: Lifestyle & Health
        {
            question: "What are the benefits of a balanced lifestyle?",
            answer: "A balanced lifestyle is essential for overall well-being. It's about finding harmony between different aspects of your life—work, family, health, and personal interests. The benefits include reduced stress, improved mental clarity, and higher energy levels. When you have a balanced lifestyle, you are less likely to experience burnout and are better equipped to handle challenges. It also ensures you have enough time for the things that bring you joy, which is crucial for long-term happiness."
        },
        {
            question: "Do you think it's important for people to take risks?",
            answer: "Yes, I believe taking calculated risks is an important part of personal growth. Stepping outside of our comfort zones, whether it's by trying a new job, starting a business, or traveling to an unfamiliar place, can lead to incredible opportunities and valuable life lessons. Without risk, there is no progress. Of course, it's important to be smart about the risks we take, but avoiding them entirely can lead to a stagnant and unfulfilling life. It's about finding a balance between security and adventure."
        },
        {
            question: "How can people live a more sustainable life?",
            answer: "People can live a more sustainable life by making conscious choices in their daily routine. This includes reducing their consumption of single-use plastics, using public transportation or cycling instead of driving, and being mindful of their energy and water usage. Another key step is to support local and sustainable businesses, and to reduce food waste. Small changes, like carrying a reusable water bottle or shopping with a cloth bag, can collectively make a big difference."
        },
        {
            question: "What are the advantages and disadvantages of fast food?",
            answer: "The primary advantage of fast food is its convenience and affordability. It's quick, easy to find, and can be a lifesaver for people with busy schedules. It's also often designed to be very palatable, which makes it a popular choice. However, the disadvantages are significant. Fast food is typically high in calories, unhealthy fats, sugar, and salt, which can lead to health problems like obesity and heart disease if consumed regularly. It also lacks essential nutrients, making it a poor long-term dietary choice."
        },
        {
            question: "Do you think people in your country are generally healthy?",
            answer: "I think it's a mixed picture. On the one hand, there is a growing awareness of the importance of health and fitness, with more people going to gyms and eating healthier. Traditional Vietnamese food, for example, is generally quite healthy, with lots of vegetables and fresh ingredients. However, the rise of modern lifestyles, with more sedentary jobs and easy access to processed foods, has also led to an increase in certain health issues. So, while there are many healthy people, there are also challenges that need to be addressed."
        },

        // Topic 9: Cities & Buildings
        {
            question: "What are the main problems facing big cities today?",
            answer: "One of the biggest problems is traffic congestion, which leads to pollution and lost time. Another major issue is the high cost of living, which makes it difficult for many people to afford housing. Cities also struggle with providing adequate public services like healthcare and education for their large populations. In addition, urban sprawl can put pressure on surrounding natural habitats. Dealing with waste management and air pollution are also ongoing challenges for city planners."
        },
        {
            question: "Do you prefer to live in a big city or a small town?",
            answer: "I think I would prefer to live in a big city, but with a small town feel. The advantage of a big city is the endless opportunities and cultural diversity. There's always something new to experience, and it's easier to find a job or pursue a specific career. However, the pace of life can be overwhelming. A small town offers a stronger sense of community and a more relaxed lifestyle. My ideal place would be a large city that has distinct, walkable neighborhoods with their own unique character, providing the best of both worlds."
        },
        {
            question: "How important are historical buildings for a city?",
            answer: "Historical buildings are extremely important for a city's identity and character. They serve as a physical link to the past, reminding us of our heritage and the stories of the people who came before us. They also attract tourists and can be a source of pride for local residents. Preserving historical buildings is essential for cultural education and can create a unique and beautiful urban environment that is distinct from the modern glass and steel architecture of today. They add soul to a city."
        },
        {
            question: "What are the advantages and disadvantages of modern architecture?",
            answer: "Modern architecture often prioritizes function and efficiency. It can be visually striking, with clean lines and innovative use of materials like glass and steel. Modern buildings are also often more energy-efficient and can be built quickly. However, a major disadvantage is that they can sometimes lack character and feel sterile or impersonal. They often don't age as gracefully as traditional buildings and can contribute to a city's 'sameness' rather than enhancing its unique history and culture."
        },
        {
            question: "What do you think is the best way to deal with traffic problems?",
            answer: "I believe the best way to deal with traffic problems is to focus on improving and promoting public transportation. This means investing in new subway lines, expanding bus routes, and ensuring services are frequent and reliable. Another effective solution is to create more dedicated bike lanes and walkable urban spaces to encourage people to use alternative modes of transport. Finally, city planners could implement a congestion charge for drivers entering the city center to reduce the number of private cars on the road."
        },
        
        // Topic 10: Science & Technology
        {
            question: "Do you think technology makes people's lives easier?",
            answer: "Yes, I think technology has made our lives much easier in many ways. It has automated many mundane tasks, from washing clothes to navigating with GPS. It has also made information more accessible than ever before, allowing us to learn, communicate, and work more efficiently. However, this convenience comes at a cost. We can become overly reliant on technology, and it has introduced new problems like digital addiction and privacy concerns."
        },
        {
            question: "What do you think about the future of artificial intelligence?",
            answer: "I have mixed feelings about the future of AI. On the one hand, I believe it has the potential to solve some of humanity's most complex problems, from discovering new medicines to improving climate models. It could make our lives more efficient and productive. However, I am also concerned about the ethical implications, such as job displacement and the potential for AI to be used for malicious purposes. The key will be to develop AI responsibly, with a focus on its benefits for all of humanity."
        },
        {
            question: "Is it important for a country to invest in science and research?",
            answer: "Absolutely. Investing in science and research is crucial for a country's long-term prosperity and security. It drives innovation, which leads to new industries, better jobs, and economic growth. Scientific breakthroughs can also help a country solve pressing challenges, such as healthcare crises or environmental issues. Furthermore, a strong scientific community can attract top talent and enhance a nation's global reputation. It’s an investment in the future of the nation."
        },
        {
            question: "What are the advantages and disadvantages of using robots in daily life?",
            answer: "The main advantage of using robots is their ability to perform repetitive, dangerous, or difficult tasks with high precision and efficiency. This could free up humans to focus on more creative and complex work. However, the most significant disadvantage is the potential for job displacement, as robots could replace human workers in many industries. There are also ethical and safety concerns, as well as the initial high cost of implementing robotic technology."
        },
        {
            question: "How has science helped us to understand the world?",
            answer: "Science has given us an incredible framework for understanding the world around us, from the smallest particles to the vastness of the universe. It has helped us to explain natural phenomena, cure diseases, and develop technologies that have transformed our lives. Through the scientific method, we can systematically test ideas and build on previous knowledge, leading to a deeper and more accurate understanding of how things work. It's the engine of human progress and knowledge."
        },

        // Topic 11: Money & Economy
        {
            question: "How important is money in a person's life?",
            answer: "Money is certainly important, as it provides security, a sense of freedom, and the ability to meet basic needs like food and shelter. It also allows us to pursue our hobbies, travel, and support the people we care about. However, I don't believe it's the most important thing. True happiness and fulfillment often come from relationships, good health, and a sense of purpose, none of which can be bought with money. It’s a tool, not the ultimate goal."
        },
        {
            question: "What are the advantages and disadvantages of online shopping?",
            answer: "Online shopping is incredibly convenient. You can shop from the comfort of your home, and there's a huge variety of products available. It's also easy to compare prices and read reviews, which helps you make an informed decision. On the other hand, a major disadvantage is that you can't physically see, touch, or try on the product before you buy it. This can lead to disappointment when the item arrives. Additionally, shipping costs and long delivery times can sometimes be a problem."
        },
        {
            question: "Do you think advertising is a good thing?",
            answer: "I believe advertising is a necessary evil. On the one hand, it's essential for businesses to let people know about their products and services. It can also be very creative and entertaining. However, I think it has a major downside. Advertising can be manipulative, creating a false sense of need and encouraging people to buy things they don't truly need. It can also be very intrusive and distracting, and it often targets vulnerable groups, like children, which is unethical."
        },
        {
            question: "What is the best way to save money?",
            answer: "The best way to save money is to create a budget and stick to it. This involves tracking your income and expenses to see where your money is going. You should also try to set a clear savings goal, whether it's for a holiday or a house deposit, to give you a reason to save. Another effective strategy is to automate your savings by setting up a recurring transfer from your checking account to a separate savings account as soon as you get paid. This makes saving a habit rather than an afterthought."
        },
        {
            question: "Do you think people should be encouraged to recycle more?",
            answer: "Yes, absolutely. Recycling is a simple but powerful way to reduce our environmental impact. It helps to conserve natural resources, save energy, and reduce the amount of waste that goes into landfills. While many people do recycle, I think more could be done to encourage it, perhaps through public education campaigns, better access to recycling facilities, or even incentives for businesses that have good recycling practices. It’s a collective responsibility."
        },

        // Topic 12: People & Relationships
        {
            question: "What are the qualities of a good friend?",
            answer: "A good friend should be someone you can trust and rely on. They should be supportive, both in good times and bad, and be willing to listen without judgment. A good friend also tells you the truth, even if it's difficult to hear, and celebrates your successes with genuine happiness. Most importantly, a good friend should accept you for who you are, with all your flaws, and make you feel comfortable being yourself."
        },
        {
            question: "Do you think it's important to be polite to others?",
            answer: "Yes, I believe politeness is a very important part of social interaction. Being polite shows respect for others, and it helps to create a more pleasant and harmonious environment. Simple acts of politeness, like saying 'please' and 'thank you,' can make a big difference in how we interact with strangers. It's a small but powerful way to show that you value other people and their feelings. Politeness is a fundamental building block of a civil society."
        },
        {
            question: "How has social media changed family relationships?",
            answer: "Social media has had a mixed impact on family relationships. On the one hand, it has made it much easier to stay in touch with family members who live far away, allowing us to share photos and life updates instantly. However, it can also lead to less face-to-face interaction, as families might be in the same room but are all looking at their phones. It also creates a new set of challenges around privacy and online behavior, especially for younger family members."
        },
        {
            question: "Do you think it's better to have a small group of friends or a large one?",
            answer: "I think it's better to have a small group of close friends. While a large group of friends might be fun for social events, a small group allows for deeper, more meaningful connections. You can be more open and vulnerable with a few trusted friends, and they are more likely to be there for you when you need help. Quality is more important than quantity when it comes to friendships. A few genuine connections are more valuable than many superficial ones."
        },
        {
            question: "Do you think children should learn to cooperate?",
            answer: "Yes, cooperation is a crucial skill for children to learn. It teaches them how to work with others towards a common goal, which is a skill they will need throughout their lives, both at school and in their future careers. Learning to cooperate also helps children to develop empathy, communication skills, and the ability to compromise. It teaches them that they are part of a team and that they need to consider the needs of others as well as their own."
        }
    ];

    const cardContainer = document.getElementById('cardContainer');
    const progressBar = document.getElementById('progressBar');
    const scoreButton = document.getElementById('scoreButton');
    const scoreResult = document.getElementById('scoreResult');

    // Create and append cards
    questions.forEach((item, index) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.setAttribute('data-index', index); 

        card.innerHTML = `
            <h2>${item.question}</h2>
            <textarea placeholder="Write your answer here..." class="user-answer-textarea" id="user-answer-${index}"></textarea>
            <div class="answer" id="answer-${index}"></div>
            <button class="toggle-btn" data-target="answer-${index}">Check & Compare</button>
        `;
        cardContainer.appendChild(card);
    });

    const cards = document.querySelectorAll('.card');
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const answerElements = document.querySelectorAll('.answer');

    // Intersection Observer for card animation
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    cards.forEach(card => {
        observer.observe(card);
    });

    // Toggle button functionality and typing effect
    toggleButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const parentCard = button.closest('.card');
            const index = parentCard.getAttribute('data-index');
            const targetElement = document.getElementById(`answer-${index}`);
            const userAnswerTextarea = document.getElementById(`user-answer-${index}`);

            if (targetElement.classList.contains('show')) {
                // Hide answer
                targetElement.classList.remove('show');
                userAnswerTextarea.style.display = 'block';
                button.textContent = 'Check & Compare';
            } else {
                // Show and type answer, keep user's textarea visible for comparison
                targetElement.classList.add('show');
                userAnswerTextarea.style.display = 'block'; 
                button.textContent = 'Hide Answer';
                
                // Clear and re-type the answer
                targetElement.textContent = '';
                typeWriterEffect(questions[index].answer, targetElement);
            }
        });
    });

    // Typing Effect Function - UPDATED FOR STABILITY
    function typeWriterEffect(text, element, delay = 10) {
        let i = 0;
        element.textContent = ''; // Clear element just in case
        const cursor = document.createElement('span');
        cursor.classList.add('typing-cursor');
        element.appendChild(cursor);
    
        function type() {
            if (i < text.length) {
                element.textContent = text.substring(0, i + 1);
                element.appendChild(cursor);
                i++;
                setTimeout(type, delay);
            } else {
                cursor.remove(); // Remove cursor when typing is done
            }
        }
        type();
    }

    // Progress bar functionality
    window.addEventListener('scroll', () => {
        const docElem = document.documentElement;
        const scrollPx = docElem.scrollTop;
        const winHeightPx = docElem.scrollHeight - docElem.clientHeight;
        const scrolled = (scrollPx / winHeightPx) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // Scoring Functionality (Guidance for self-assessment)
    scoreButton.addEventListener('click', () => {
        // As a language model, I cannot accurately "score" a user's free-form text answer
        // against a sample answer. IELTS speaking is graded on fluency, vocabulary,
        // grammar, and coherence, not on exact wording.

        // Instead of a numerical score, this button will provide guidance.
        scoreResult.innerHTML = `
            <p><strong>Your score is based on self-assessment!</strong></p>
            <p>An IELTS speaking answer isn't about getting the "right" words. It's about how you express your ideas.</p>
            <p>To evaluate your answers, consider these questions:</p>
            <ul>
                <li>Did you answer the question directly and fully?</li>
                <li>Did you use a wide range of vocabulary?</li>
                <li>Was your grammar and sentence structure accurate?</li>
                <li>Did you speak fluently without long pauses?</li>
            </ul>
            <p>By comparing your answers with our samples, you can identify areas for improvement. Keep practicing!</p>
        `;
    });
});