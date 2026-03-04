// o user.ts precisa definir a estrutura de dados (interface) que sera consumida da API pública
//é tipo o mapa de dados ele define que o usuário tem nome, e-mail e cidade

export interface User {
  id: number;          
  name: string;    
  email: string;     
  phone: string;    
  website: string;  
  
  // Como o endereço e a empresa têm vários dados dentro, criamos sub-objetos
  address: {
    city: string;  // A cidade do usuário 
  };
  
  company: {
    name: string;  // O nome da empresa onde trabalha 
  };
}