let totalGeral = 0;
let contLinhas = 0;
let contarlinha = 0;

function corpotabela(){
	
	let corpo = document.getElementById('tabelaCorpo');
	
	let produto = document.getElementById('produto').value;
	let qtd = document.getElementById('quantidade').value;
	let preco = document.getElementById('preco').value;
	
	let total=qtd*preco;
	
	let linhaTR = document.createElement('tr');
	
	//exibindo no consle do navegador as variavéis         
	
	console.log(produto);
	console.log(qtd);
	console.log(preco);
	console.log(total);
	
	// INCLUIR DENTRO DE UMA TR A MINHA ESTRUTURA DE HTML / NO SINAL DE ${} É PARA FAZER A INTERPOLAÇÃO.
	linhaTR.innerHTML = `
			<td>${produto}</td>
	        <td>${qtd}</td>
	        <td>${preco}</td>
	        <td>${total}</td>
	        <td class="branco">${total}<button onclick="excluirLinha(this);">Excluir</button></td>
			`;

			
	// ADICIONANDO NO TBODY A LINHA
		corpo.appendChild(linhaTR);
		
	// TOTAL
	
	totalGeral = totalGeral + total;
	console.log(totalGeral);
    document.getElementById('totalCompra').textContent= 'O resultado é '+ totalGeral;	

	if(produto == ''){

			alert('VOCÊ DEIXOU O CAMPO VAZIO');
			console.log('ugjgjg');
		}

		if(qtd == ''){
			
			
			alert('VOCÊ DEIXOU O CAMPO VAZIO');
			return;
		}
		
		if(preco==''){
			
			alert('VOCÊ DEIXOU O CAMPO VAZIO');
			return;
		}
		
		if(total ==''){
			
			alert('VOCÊ DEIXOU O CAMPO VAZIO');
			return;
		}

		
		contLinhas = contLinhas + 1;
		
		if(contLinhas >= 8){
			
			alert('Você ultrapassou o total de linhas');
			return;
		}
		
		if(totalGeral> 200 ){
			
			alert('O total geral ultrapassou de 200');
			return;
			
		}
		
		document.getElementById('contador').textContent = 'TOTAL: ' + contLinhas;
	
}

function excluirLinha(botao){
	
	if(contLinhas==1){
			
			alert('Não pode ter menos que 1');
			return;
			
		}
		
		
	console.log('FUNÇÃO DE EXCLUSÃO');
	
	//RECUPERANDO A LINHA DO BOTÃO
	// UTILIZO O MÉTODO CLOSET PARA RECUPERAR A LINHA MAIS PRÓXIMA
	let linha = botao.closest('tr');
	
	//RECUPERANDO CÉLULA MAIS PRÓXIMA
	let celula = botao.closest('td');
	
	// ATRIBUINDO O CONTEUDO DO TD PARA A VARIÁVEL
	let valortd = parseFloat(celula.textContent);
	
	// DEDUZINDO O VALOR TOTAL
	totalGeral = totalGeral - valortd;
	
	// EXIBINDO O VALOR TOTAL
	document.getElementById('totalCompra').textContent= 'O resultado é '+ totalGeral;	
	
	//removendo a linha com o método remove
	linha.remove();
	
	contLinhas = contLinhas-1;
	
	}
	
function calculowhile(){
	
	console.log('está funcionando');
	
	let numeroInput = parseInt(document.getElementById('while').value);
	
	while(numeroInput > 0){
		
		console.log('teste do while');
		
		numeroInput = numeroInput - 1;
		
		
	}
	}
	
	function testarFor(){
		
		console.log('está funcionando');
		
		for(let i=0; i < 4; i++){
			
			
			console.log('Cruzeirão cabuloso');
			
		}	
		
	}
	
	function testarArreio(){
		
		let carros = ['monza','fusca','veraneio','fiat 147'];
		
		for(let i = 0; i < carros.length; i++){
			
			console.log(carros[i]);
		
		}
		
		
	}


