import React, { useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Code, 
  Smartphone, 
  Globe, 
  Database, 
  Calendar, 
  Users, 
  CheckCircle, 
  ArrowRight,
  Phone,
  Instagram,
  Star,
  Zap,
  Shield,
  Rocket,
  Menu,
  X
} from 'lucide-react'
import './App.css'
import techBg from './assets/tech-bg.jpg'
import codeBg from './assets/code-bg.jpg'
import programmerImg from './assets/programmer.jpg'
import logo from "./assets/logo-sem-fundo.png";
import logo2 from "./assets/logo2.jpg";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [typedText, setTypedText] = useState('')
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])

  const fullText = "Desenvolvimento de Software Sob Medida"

  // Função para normalizar caracteres especiais em IDs
  const normalizeId = (text) => {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove acentos
      .replace(/[^a-z0-9]/g, '') // Remove caracteres especiais
  }

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1))
        i++
      } else {
        clearInterval(timer)
      }
    }, 100)
    return () => clearInterval(timer)
  }, [])

  const services = [
    {
      icon: <Globe className="w-8 h-8 text-blue-600" />,
      title: "Landing Pages",
      description: "Páginas de conversão otimizadas para capturar leads e aumentar vendas",
      delay: 0.1
    },
    {
      icon: <Code className="w-8 h-8 text-blue-600" />,
      title: "Aplicações Web",
      description: "Sistemas web responsivos e modernos para sua empresa",
      delay: 0.2
    },
    {
      icon: <Database className="w-8 h-8 text-blue-600" />,
      title: "Sistemas ERP",
      description: "Gestão empresarial integrada e personalizada",
      delay: 0.3
    },
    {
      icon: <Smartphone className="w-8 h-8 text-blue-600" />,
      title: "Apps Mobile",
      description: "Aplicativos nativos para iOS e Android",
      delay: 0.4
    }
  ]

  const features = [
    {
      icon: <Zap className="w-6 h-6 text-blue-600" />,
      title: "Desenvolvimento Ágil",
      description: "Entregas rápidas com metodologias modernas"
    },
    {
      icon: <Shield className="w-6 h-6 text-blue-600" />,
      title: "Código Seguro",
      description: "Segurança e qualidade em cada linha de código"
    },
    {
      icon: <Rocket className="w-6 h-6 text-blue-600" />,
      title: "Performance",
      description: "Aplicações otimizadas para máxima velocidade"
    }
  ]

  const handleWhatsApp = () => {
    window.open('https://wa.me/5515997740361', '_blank')
  }

  const handleInstagram = () => {
    window.open('https://instagram.com/azosystems', '_blank')
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const cardHoverVariants = {
    hover: {
      scale: 1.05,
      y: -10,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  }

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50"
      >
        <div className="container mx-auto px-4 py-6 flex justify-between items-center">
          <motion.div 
            whileHover={{ scale: 1.05 }}
          >
            <img 
              src={logo} 
              alt="AzoSystems" 
              className="h-20 w-auto" // aumenta a altura
            />

          </motion.div>
          
          <nav className="hidden md:flex space-x-8">
            {['Sobre', 'Serviços', 'Agendazo', 'Contato'].map((item, index) => (
              <motion.a
                key={item}
                href={`#${normalizeId(item)}`}
                className="text-gray-600 hover:text-blue-600 transition-colors relative"
                whileHover={{ scale: 1.1 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                {item}
                <motion.div
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600"
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button 
              onClick={handleWhatsApp} 
              className="bg-blue-600 hover:bg-blue-700 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Phone className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-200"
            >
              <div className="container mx-auto px-4 py-4 space-y-4">
                {['Sobre', 'Serviços', 'Agendazo', 'Contato'].map((item) => (
                  <motion.a
                    key={item}
                    href={`#${normalizeId(item)}`}
                    className="block text-gray-600 hover:text-blue-600 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    whileHover={{ x: 10 }}
                  >
                    {item}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-fix-ios"
          style={{ backgroundImage: `url(${techBg})`, y }}
        >
          <div className="absolute inset-0 bg-blue-900/80"></div>
        </motion.div>
        
        <motion.div 
          className="relative z-10 container mx-auto px-4 text-center text-white"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          
          <motion.h1 
            className="text-[clamp(2.5rem,5vw,4.5rem)] md:text-[clamp(3rem,5vw,5.5rem)] font-bold leading-tight px-2 sm:px-4 text-center"
            variants={itemVariants}
            
          
          >

            <span className="block">Desenvolvimento de</span>
            <motion.span 
              className="block text-blue-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              Software Sob Medida
            </motion.span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-gray-200"
            variants={itemVariants}
          >
            Transformamos suas ideias em soluções tecnológicas robustas e escaláveis. 
            Especialistas em criar software que impulsiona seu negócio.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                onClick={handleWhatsApp}
                className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-4 transition-all duration-300"
              >
                Solicitar Orçamento
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
                <Button 
                  size="lg" 
                  onClick={handleWhatsApp}
                  className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4 transition-all duration-300"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Conhecer o Agendazo
                </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Animated Code Elements */}
        <motion.div 
          className="absolute bottom-10 left-10 text-blue-300 font-mono text-sm opacity-60 hidden lg:block"
          variants={floatingVariants}
          animate="animate"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
          >
            {'<AzoSystems />'}
          </motion.div>
        </motion.div>
        <motion.div 
          className="absolute top-20 right-10 text-blue-300 font-mono text-sm opacity-60 hidden lg:block"
          variants={floatingVariants}
          animate="animate"
          transition={{ delay: 1 }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
          >
            {'function buildSoftware() { ... }'}
          </motion.div>
        </motion.div>

        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              x: [-10, 10, -10],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-4 bg-blue-100 text-blue-800">Sobre Nós</Badge>
              <h2 className="text-4xl font-bold mb-6 text-gray-800">
                Expertise Técnica em Desenvolvimento de Software
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                A Azo Systems é uma empresa especializada em desenvolvimento de software localizada 
                no interior de São Paulo. Combinamos conhecimento técnico avançado com a agilidade 
                e proximidade que só a Azo Systems pode oferecer.
              </p>
              <motion.div 
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {features.map((feature, index) => (
                  <motion.div 
                    key={index} 
                    className="text-center"
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.div 
                      className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      {feature.icon}
                    </motion.div>
                    <h3 className="font-semibold text-gray-800 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.img 
                src={programmerImg} 
                alt="Desenvolvimento de Software" 
                className="rounded-lg shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              />
              <motion.div 
                className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-4 rounded-lg shadow-lg"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm">Projetos Entregues</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Serviços Section */}
      <section id="servicos" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-4 bg-blue-100 text-blue-800">Nossos Serviços</Badge>
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              Soluções Completas em Software
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Desenvolvemos software sob medida para atender às necessidades específicas 
              do seu negócio, desde landing pages até sistemas complexos.
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover="hover"
                custom={service.delay}
              >
                <Card 
                  className="hover:shadow-lg transition-shadow duration-300 border-0 shadow-md h-full cursor-pointer"
                  variants={cardHoverVariants}
                >
                  <CardHeader className="text-center">
                    <motion.div 
                      className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      {service.icon}
                    </motion.div>
                    <CardTitle className="text-xl text-gray-800">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center text-gray-600">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Agendazo Section */}
      <section id="Agendazo" className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white relative overflow-hidden">
        <motion.div 
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{ backgroundImage: `url(${codeBg})`, y }}
        ></motion.div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Badge className="mb-4 bg-blue-500/30 text-blue-100 border-blue-400">
                Produto Próprio
              </Badge>
              <h2 className="text-4xl font-bold mb-6">
                Agendazo - Sistema de Agendamento
              </h2>
              <p className="text-xl mb-8 text-blue-100">
                Solução completa para profissionais que trabalham com horário marcado. 
                Gerencie seus agendamentos de forma simples e eficiente.
              </p>
              
              <motion.div 
                className="space-y-4 mb-8"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {[
                  "Ideal para dentistas, massoterapeutas, designers de sobrancelha",
                  "Interface responsiva para web e mobile",
                  "Gestão completa de clientes e horários",
                  "Notificações automáticas"
                ].map((feature, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-center"
                    variants={itemVariants}
                    whileHover={{ x: 10 }}
                  >
                    <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                    <span>{feature}</span>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div 
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8"
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-sm text-blue-200">Preço Promocional</div>
                    <div className="flex items-center">
                      <motion.span 
                        className="text-3xl font-bold"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                        viewport={{ once: true }}
                      >
                        R$ 69,90
                      </motion.span>
                      <span className="text-lg text-blue-200 line-through ml-2">R$ 114,90</span>
                    </div>
                    <div className="text-sm text-blue-200">por mês</div>
                  </div>
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                  >
                    <Badge className="bg-green-500 text-white">
                      Oferta Limitada
                    </Badge>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  size="lg" 
                  onClick={handleWhatsApp}
                  className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-4 transition-all duration-300"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Conhecer o Agendazo
                </Button>
              </motion.div>
            </motion.div>

            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <motion.div 
                className="bg-white/10 backdrop-blur-sm rounded-lg p-8"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-center mb-6">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <Calendar className="w-16 h-16 text-blue-300 mx-auto mb-4" />
                  </motion.div>
                  <h3 className="text-2xl font-bold">Agendazo Dashboard</h3>
                  <p className="text-blue-200">Interface intuitiva e moderna</p>
                </div>
                
                <motion.div 
                  className="space-y-4"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {[
                    { icon: Users, label: "Clientes Ativos", value: "247" },
                    { icon: Calendar, label: "Agendamentos Hoje", value: "12" },
                    { icon: Star, label: "Avaliação Média", value: "4.9" }
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      className="bg-white/20 rounded-lg p-4"
                      variants={itemVariants}
                      whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.3)" }}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <item.icon className="w-5 h-5 text-blue-300 mr-3" />
                          <span>{item.label}</span>
                        </div>
                        <motion.span 
                          className="font-bold"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          transition={{ delay: index * 0.1 + 0.5, type: "spring", stiffness: 200 }}
                          viewport={{ once: true }}
                        >
                          {item.value}
                        </motion.span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      

      {/* Contato Section */}
      <section id="contato" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-4 bg-blue-100 text-blue-800">Contato</Badge>
            <h2 className="text-4xl font-bold mb-6 text-gray-800">
              Vamos Conversar Sobre Seu Projeto
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Entre em contato conosco e descubra como podemos transformar 
              suas ideias em soluções tecnológicas de sucesso.
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants}>
              <Card 
                className="border-0 shadow-lg h-full"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <CardHeader className="text-center">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                  >
                    <Phone className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  </motion.div>
                  <CardTitle className="text-xl">WhatsApp</CardTitle>
                  <CardDescription>Fale conosco agora mesmo</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-2xl font-bold text-gray-800 mb-4">(15) 99774-0361</p>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      onClick={handleWhatsApp}
                      className="bg-green-600 hover:bg-green-700 w-full transition-all duration-300"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Enviar Mensagem
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card 
                className="border-0 shadow-lg h-full"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <CardHeader className="text-center">
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, -10, 10, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 3,
                      delay: 1
                    }}
                  >
                    <Instagram className="w-12 h-12 text-pink-600 mx-auto mb-4" />
                  </motion.div>
                  <CardTitle className="text-xl">Instagram</CardTitle>
                  <CardDescription>Acompanhe nossos projetos</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-2xl font-bold text-gray-800 mb-4">@azosystems</p>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button 
                      onClick={handleInstagram}
                      variant="outline"
                      className="border-pink-600 text-pink-600 hover:bg-pink-600 hover:text-white w-full transition-all duration-300"
                    >
                      <Instagram className="w-4 h-4 mr-2" />
                      Seguir no Instagram
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <motion.footer 
        className="bg-gray-900 text-white py-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants}>
              <motion.div 
                className="text-2xl font-bold mb-4"
                whileHover={{ scale: 1.05 }}
              >
                <img 
                src={logo2} 
                alt="AzoSystems" 
                className="h-24 w-auto mx-auto mb-6"
              />

              </motion.div>
              <p className="text-gray-400 mb-4">
                Desenvolvimento de software sob medida no interior de São Paulo.
              </p>
              <div className="flex space-x-4">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={handleWhatsApp}
                    className="border-gray-600 text-gray-300 hover:bg-gray-700"
                  >
                    <Phone className="w-4 h-4" />
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={handleInstagram}
                    className="border-gray-600 text-gray-300 hover:bg-gray-700"
                  >
                    <Instagram className="w-4 h-4" />
                  </Button>
                </motion.div>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <h3 className="font-semibold mb-4">Serviços</h3>
              <ul className="space-y-2 text-gray-400">
                {['Landing Pages', 'Aplicações Web', 'Sistemas ERP', 'Apps Mobile'].map((service, index) => (
                  <motion.li 
                    key={service}
                    whileHover={{ x: 5, color: "#60A5FA" }}
                    transition={{ duration: 0.2 }}
                  >
                    {service}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <h3 className="font-semibold mb-4">Produto</h3>
              <ul className="space-y-2 text-gray-400">
                <motion.li whileHover={{ x: 5, color: "#60A5FA" }}>
                  Agendazo - Sistema de Agendamento
                </motion.li>
                <motion.li whileHover={{ x: 5, color: "#60A5FA" }}>
                  R$ 69,90/mês
                </motion.li>
                <motion.li whileHover={{ x: 5, color: "#60A5FA" }}>
                  Oferta por tempo limitado
                </motion.li>
              </ul>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
          >
            <p>&copy; 2024 Azo Systems. Todos os direitos reservados.</p>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  )
}

export default App

