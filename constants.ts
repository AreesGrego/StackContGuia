import { Guide, GuideCategory } from './types';

export const GUIDES: Guide[] = [
  {
    id: 'nfs-simples',
    title: 'Emissão de Nota Fiscal - Simples Nacional',
    category: GuideCategory.SIMPLES,
    steps: [
      {
        id: 1,
        title: 'Acesso ao Sistema',
        description: 'Faça o acesso ao sistema, via login e senha ou Certificado Digital, e após acessar, clique em emissão de NFS-e para ser direcionado para a tela de emissão de notas.',
        details: []
      },
      {
        id: 2,
        title: 'Dados da Empresa',
        description: 'Informe a data de emissão da nota fiscal no campo “Data de Competência” e selecione a opção “Prestador”. O sistema puxará os dados da sua empresa (CNPJ, Razão Social...). No campo “Regime de Apuração” deverá selecionar a opção “Regime de apuração dos tributos federais e municipais pelo simples Nacional”.',
        details: []
      },
      {
        id: 3,
        title: 'Tomador do Serviço',
        description: 'No campo “Tomador do Serviço”, deverá selecionar a opção "Brasil" caso seu cliente seja do território nacional e "exterior" caso seja uma empresa de fora do Brasil. Existe também a opção de "tomador não informado” caso não tenha os dados do cliente. Após preencher o CNPJ ou CPF, o próprio sistema vai puxar os dados do cliente. No quadro “Intermediário”, você pode marcar a opção “Intermediário não informado”. Após basta clicar no botão “Avançar”.',
        details: []
      },
      {
        id: 4,
        title: 'Serviços Prestados',
        description: `Agora vamos informar os serviços prestados.

Informe a cidade e qual foi a atividade prestada referente a essa nota fiscal que está sendo emitida. Importante ressaltar que se a empresa deverá informar manualmente a atividade vinculada ao seu CNPJ, no campo de seleção aparecerá todos os códigos.

No campo “O serviço prestado é um caso de: exportação, imunidade ou não incidência do ISSQN?” Sendo um serviço no Brasil, selecione a opção "não" e caso atenda os critérios de exportação de serviço, você deverá marcar “sim” para ter direito às isenções de impostos.`,
        details: []
      },
      {
        id: 5,
        title: 'Discriminação',
        description: `Na discriminação dos serviços insira uma descrição do serviço prestado. Caso queira é possível incluir outras informações neste campo, como a forma de pagamento, por exemplo.
Sugestão: "Serviços prestados em [Descreva a atividade] no período de [mm/aaaa]. Pagamento via PIX no CNPJ XX.XXX.XXX.XXXX-XX."
Os campos de informação complementares, preencher somente se houver necessidade. Selecionar o código NBS correspondente ao seu serviço.`,
        details: [],
      },
      {
        id: 6,
        title: 'Valor do Serviço',
        description: 'Insira o valor do serviço prestado que foi combinado com o seu cliente.',
        details: []
      },
      {
        id: 7,
        title: 'Retenção de ISS',
        description: 'No campo “Há retenção do ISS Retido pelo Tomador ou pelo Intermediador” a indicação da opção sim ou não irá depender das atividades prestadas, do seu cliente e da legislação municipal. Na maioria dos casos o ISS não será retido e você deve marcar a opção não. Se preferir, consulte nossa equipe para outras condições em que o ISS deve ser retido pelo tomador do serviço.',
        details: []
      },
      {
        id: 8,
        title: 'Tributação Federal',
        description: 'No quadro de tributação federal, como a sua empresa é optante pelo Simples Nacional, os valores podem ficar em branco, não há necessidade de preenchimento.',
        details: []
      },
      {
        id: 9,
        title: 'Valor Aproximado',
        description: 'No campo “Valor Aproximado dos Tributos” selecione a opção “Informar alíquota do Simples nacional”.',
        details: []
      },
      {
        id: 10,
        title: 'Finalização',
        description: 'Para finalizar basta avançar a tela, revisar as informações preenchidas e concluir a emissão, no botão Emitir NFS-e.',
        details: []
      }
    ]
  },
  {
    id: 'nfs-exportacao',
    title: 'Exportação | Simples Nacional',
    category: GuideCategory.SIMPLES,
    steps: [
      {
        id: 1,
        title: 'Acesso e Login',
        description: `Acesse o portal nacional.
Faça o login informando o CNPJ da sua empresa e a senha de acesso, ou entre utilizando o Certificado Digital da empresa. Para acessar com certificado, selecione a opção indicada na imagem abaixo.

Após acessar o sistema, clique em “Emissão de NFS-e” para ir para a tela de emissão de notas.`,
        details: []
      },
      {
        id: 2,
        title: 'Dados Iniciais',
        description: `Informe a data em que está emitindo a nota no campo “Data de Competência” e selecione a opção “Prestador”.

No campo “Regime de Apuração dos Tributos”, selecione a opção “Regime de apuração dos tributos federais e municipais pelo Simples Nacional”.`,
        details: []
      },
      {
        id: 3,
        title: 'Tomador (Exterior)',
        description: `No campo “Tomador do Serviço”, selecione a opção “Exterior”.

Informe se o “NIF” do seu cliente será informado.
NIF (Número de Identificação Fiscal) é o número usado fora do Brasil para identificar uma pessoa ou empresa em outro país. É equivalente ao CPF ou CNPJ, mas é emitido pela Receita Federal do país estrangeiro.

Se selecionar “Sim”, informe o código do NIF.

Informe os dados do seu cliente.

No quadro “Intermediário”, marque a opção “Intermediário não informado”.

Depois, clique no botão “Avançar”.`,
        details: []
      },
      {
        id: 4,
        title: 'Local e Serviço',
        description: `Em “Local da Prestação de Serviços”, informe a cidade onde o serviço foi realizado.

Em “Código de Tributação Nacional”, digite o serviço prestado.`,
        details: []
      },
      {
        id: 5,
        title: 'Isenção ISSQN',
        description: `No campo “O serviço prestado é um caso de: exportação, imunidade ou não incidência do ISSQN?”, selecione “Sim” se o serviço atender aos requisitos de exportação, ou “Não” caso contrário.

Caso tenha selecionado “Sim” no campo acima, marque “Exportação de Serviço” em “Qual o motivo da não tributação do ISSQN sobre o serviço prestado?”.

Informe o país onde o serviço foi prestado e o resultado ocorreu.`,
        details: []
      },
      {
        id: 6,
        title: 'Discriminação',
        description: `Em “Discriminação dos Serviços”, insira uma descrição do serviço prestado. Você também pode incluir outras informações, como a forma de pagamento.
Sugestão de preenchimento:
“Prestação de serviços de XXXXXX realizado em Mês/Ano.
Isento de ISS conforme LC n° 116/2003 Art.2° Inciso I.
Não Incidencia de PIS conforme Lei 10637 Art. 5° item II.
Não Incidencia de COFINS conforme Lei 10833 Art. 6° item II.
Não há retenções na nota fiscal por se tratar de serviços para o Exterior.”

Digite o NBS do serviço, que corresponde ao detalhamento mais próximo do que foi executado.`,
        details: []
      },
      {
        id: 7,
        title: 'Comércio Exterior',
        description: `Em “Informações para Comércio Exterior”, preencha os campos da seguinte forma:
• Modo de Prestação: selecione “Transfronteiriço”.
• Vínculo entre as partes: escolha “Sem vínculo com o tomador/prestador”.
• Moeda: informe o código numérico da moeda estrangeira, conforme o padrão do Banco Central. Por exemplo:

Dólar - 220
Euro - 978
Iene: 470
Dólar Canadense: 165

• Valor do serviço em moeda estrangeira: preencha o valor correspondente na moeda escolhida.

• Mecanismo de apoio/fomento ao Comércio Exterior (prestador): selecione “Nenhum”.
• Mecanismo de apoio/fomento ao Comércio Exterior (tomador): selecione “Nenhum”.
• Vínculo com movimentação temporária de bens: marque “Não”.
• Compartilhar a NFS-e com o MDIC: selecione “Não”.

Os campos de informações complementares não precisam ser preenchidos. Depois, clique em “Avançar”.`,
        details: []
      },
      {
        id: 8,
        title: 'Valor',
        description: `Em seguida, insira o valor do serviço prestado conforme combinado com o seu cliente.`,
        details: []
      },
      {
        id: 9,
        title: 'Retenções e Benefícios',
        description: `Os campos a seguir serão preenchidos automaticamente da seguinte forma:

• A exigibilidade do recolhimento do ISSQN está suspensa? Não
• Há retenção do ISSQN pelo Tomador ou pelo Intermediário? Não
• Este serviço está amparado por algum benefício municipal? Não`,
        details: []
      },
      {
        id: 10,
        title: 'Tributação Federal',
        description: `No quadro “Tributação Federal”, em “Situação Tributária do PIS/COFINS”, selecione “Operação sem incidência da contribuição”.
Os campos “Valor Retido IRRF”, “Valor Retido CSLL” e “Valor Retido CP” devem permanecer sem preenchimento.`,
        details: []
      },
      {
        id: 11,
        title: 'Valor Aproximado',
        description: `No campo “Valor Aproximado dos Tributos”, selecione a opção “Informar alíquota do Simples Nacional”.

Em Faturamento para, marque “Exterior”.

O percentual a ser utilizado está na coluna “Total %”.`,
        details: []
      },
      {
        id: 12,
        title: 'Finalização',
        description: `Para finalizar, clique em “Avançar”, revise as informações e selecione “Emitir NFS-e” para concluir a emissão.`,
        details: []
      }
    ]
  },
  {
    id: 'nfs-lucro-presumido',
    title: 'Emissão de Nota Fiscal - Lucro Presumido',
    category: GuideCategory.LUCRO_PRESUMIDO,
    steps: [
      {
        id: 1,
        title: 'Acesso ao Sistema',
        description: 'Faça o acesso ao sistema, via login e senha ou Certificado Digital, e após acessar, clique em emissão de NFS-e para ser direcionado para a tela de emissão de notas.',
        details: []
      },
      {
        id: 2,
        title: 'Dados da Empresa',
        description: 'Informe a data de emissão da nota fiscal no campo “Data de Competência” e selecione a opção “Prestador”. O sistema puxará os dados da sua empresa (CNPJ, Razão Social...). No campo “Regime de Apuração” deverá selecionar a opção “Normal” (ou “Tributação Normal”, conforme disponível no sistema).',
        details: []
      },
      {
        id: 3,
        title: 'Tomador do Serviço',
        description: 'No campo “Tomador do Serviço”, deverá selecionar a opção "Brasil" caso seu cliente seja do território nacional e "exterior" caso seja uma empresa de fora do Brasil. Existe também a opção de "tomador não informado” caso não tenha os dados do cliente. Após preencher o CNPJ ou CPF, o próprio sistema vai puxar os dados do cliente. No quadro “Intermediário”, você pode marcar a opção “Intermediário não informado”. Após basta clicar no botão “Avançar”.',
        details: []
      },
      {
        id: 4,
        title: 'Serviços Prestados',
        description: `Agora vamos informar os serviços prestados.

Informe a cidade e qual foi a atividade prestada referente a essa nota fiscal que está sendo emitida. Importante ressaltar que se a empresa deverá informar manualmente a atividade vinculada ao seu CNPJ, no campo de seleção aparecerá todos os códigos.

No campo “O serviço prestado é um caso de: exportação, imunidade ou não incidência do ISSQN?” Sendo um serviço no Brasil, selecione a opção "não" e caso atenda os critérios de exportação de serviço, você deverá marcar “sim” para ter direito às isenções de impostos.`,
        details: []
      },
      {
        id: 5,
        title: 'Discriminação',
        description: `Na discriminação dos serviços insira uma descrição do serviço prestado. Caso queira é possível incluir outras informações neste campo, como a forma de pagamento, por exemplo.
Sugestão: "Serviços prestados em [Descreva a atividade] no período de [mm/aaaa]. Pagamento via PIX no CNPJ XX.XXX.XXX.XXXX-XX."
Os campos de informação complementares, preencher somente se houver necessidade. Selecionar o código NBS correspondente ao seu serviço.`,
        details: []
      },
      {
        id: 6,
        title: 'Valor do Serviço',
        description: 'Insira o valor do serviço prestado que foi combinado com o seu cliente.',
        details: []
      },
      {
        id: 7,
        title: 'Retenção de ISS',
        description: 'No campo “Há retenção do ISS Retido pelo Tomador ou pelo Intermediador” a indicação da opção sim ou não irá depender das atividades prestadas, do seu cliente e da legislação municipal. Na maioria dos casos o ISS não será retido e você deve marcar a opção não. Se preferir, consulte nossa equipe para outras condições em que o ISS deve ser retido pelo tomador do serviço.',
        details: []
      },
      {
        id: 8,
        title: 'Tributação Federal',
        description: `No campo de tributação federal, selecione a opção “Operação Tributável com alíquota básica” e informe os impostos a serem retidos pelo tomador (PIS, Cofins, IRRF e CSLL).
No campo “BC PIS/COFINS”, deverá repetir o valor bruto do serviço prestado e preencher os campos com os percentuais de impostos e valor a ser retido.`,
        details: []
      },
      {
        id: 9,
        title: 'Valor Aproximado',
        description: 'No campo “Valor Aproximado dos Tributos” selecione a opção “Configurar os valores percentuais correspondentes” e preencha os demais campos com o valor e o percentual da carga tributária total incidente na operação.',
        details: []
      },
      {
        id: 10,
        title: 'Finalização',
        description: 'Para finalizar basta avançar a tela, revisar as informações preenchidas e concluir a emissão, no botão Emitir NFS-e.',
        details: []
      }
    ]
  },
  {
    id: 'nfs-exportacao-lucro',
    title: 'Exportação | Lucro Presumido',
    category: GuideCategory.LUCRO_PRESUMIDO,
    steps: [
      {
        id: 1,
        title: 'Acesso ao Portal',
        description: `Acesse o portal nacional.
Faça o login informando o CNPJ da sua empresa e a senha de acesso, ou entre utilizando o Certificado Digital da empresa. Para acessar com certificado, selecione a opção indicada na imagem abaixo.

Após acessar o sistema, clique em “Emissão de NFS-e” para ir para a tela de emissão de notas.`,
        details: []
      },
      {
        id: 2,
        title: 'Dados Iniciais',
        description: `Informe a data em que está emitindo a nota no campo “Data de Competência” e selecione a opção “Prestador”.`,
        details: []
      },
      {
        id: 3,
        title: 'Tomador (Exterior)',
        description: `No campo “Tomador do Serviço”, selecione a opção “Exterior”.

Informe se o “NIF” do seu cliente será informado.
NIF (Número de Identificação Fiscal) é o número usado fora do Brasil para identificar uma pessoa ou empresa em outro país. É equivalente ao CPF ou CNPJ, mas é emitido pela Receita Federal do país estrangeiro.

Se selecionar “Sim”, informe o código do NIF.

Se selecionar “Não”, informe o motivo escolhendo “Não exigência do NIF”.

Informe os dados do seu cliente.

No quadro “Intermediário”, marque a opção “Intermediário não informado”.
Depois, clique no botão “Avançar”.`,
        details: []
      },
      {
        id: 4,
        title: 'Local e Serviço',
        description: `Em “Local da Prestação de Serviços”, informe a cidade onde o serviço foi realizado.

Em “Código de Tributação Nacional”, digite o serviço prestado.`,
        details: []
      },
      {
        id: 5,
        title: 'Isenção ISSQN',
        description: `No campo “O serviço prestado é um caso de: exportação, imunidade ou não incidência do ISSQN?”, selecione “Sim” se o serviço atender aos requisitos de exportação, ou “Não” caso contrário.

Caso tenha selecionado “Sim” no campo acima, marque “Exportação de Serviço” em “Qual o motivo da não tributação do ISSQN sobre o serviço prestado?”.

Informe o país onde o serviço foi prestado e o resultado ocorreu.`,
        details: []
      },
      {
        id: 6,
        title: 'Discriminação',
        description: `Em “Discriminação dos Serviços”, insira uma descrição do serviço prestado. Você também pode incluir outras informações, como a forma de pagamento.
Sugestão de preenchimento:
“Prestação de serviços de XXXXXX realizado em Mês/Ano.
Isento de ISS conforme LC n° 116/2003 Art.2° Inciso I.
Não Incidencia de PIS conforme Lei 10637 Art. 5° item II.
Não Incidencia de COFINS conforme Lei 10833 Art. 6° item II.
Não há retenções na nota fiscal por se tratar de serviços para o Exterior.”

Digite o NBS do serviço, que corresponde ao detalhamento mais próximo do que foi executado.`,
        details: []
      },
      {
        id: 7,
        title: 'Comércio Exterior',
        description: `Em “Informações para Comércio Exterior”, preencha os campos da seguinte forma:
• Modo de Prestação: selecione “Transfronteiriço”.
• Vínculo entre as partes: escolha “Sem vínculo com o tomador/prestador”.
• Moeda: informe o código numérico da moeda estrangeira, conforme o padrão do Banco Central. Por exemplo:

Dólar - 220
Euro - 978
Iene: 470
Dólar Canadense: 165

• Valor do serviço em moeda estrangeira: preencha o valor correspondente na moeda escolhida.

• Mecanismo de apoio/fomento ao Comércio Exterior (prestador): selecione “Nenhum”.
• Mecanismo de apoio/fomento ao Comércio Exterior (tomador): selecione “Nenhum”.
• Vínculo com movimentação temporária de bens: marque “Não”.
• Compartilhar a NFS-e com o MDIC: selecione “Não”.

Os campos de informações complementares não precisam ser preenchidos. Depois, clique em “Avançar”.`,
        details: []
      },
      {
        id: 8,
        title: 'Valor',
        description: `Em seguida, insira o valor do serviço prestado conforme combinado com o seu cliente.`,
        details: []
      },
      {
        id: 9,
        title: 'Retenções e Benefícios',
        description: `Os campos a seguir serão preenchidos automaticamente da seguinte forma:
• A exigibilidade do recolhimento do ISSQN está suspensa? Não
• Há retenção do ISSQN pelo Tomador ou pelo Intermediário? Não
• Este serviço está amparado por algum benefício municipal? Não`,
        details: []
      },
      {
        id: 10,
        title: 'Tributação Federal',
        description: `No quadro “Tributação Federal”, em “Situação Tributária do PIS/COFINS”, selecione “Operação sem incidência da contribuição”.
Os campos “Valor Retido IRRF”, “Valor Retido CSLL” e “Valor Retido CP” devem permanecer sem preenchimento.`,
        details: []
      },
      {
        id: 11,
        title: 'Valor Aproximado',
        description: `No campo “Valor Aproximado dos Tributos” selecione a opção “Configurar os valores percentuais correspondentes”.

O Percentual será: Federal será de 7,68%, Estadual 0,00%, Municipal: 0,00%.`,
        details: []
      },
      {
        id: 12,
        title: 'Finalização',
        description: `Para finalizar, clique em “Avançar”, revise as informações e selecione “Emitir NFS-e” para concluir a emissão.`,
        details: []
      }
    ]
  }
];