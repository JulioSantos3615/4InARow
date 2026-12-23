	
	const allplaces = document.querySelectorAll('.place');
	var player = 1;

	function clear_(){
		player = 1;
        allplaces.forEach((place, index) => {
        	place.classList.remove('red', 'yellow');
            place.value = "";
            if ((index + 1) % 6 == 0) {
            	place.classList.add('next');
            } else {
            	place.classList.remove('next');
            }
        });
    }

    function show(winner, val){
    	const tit = document.getElementById("tit");
    	const viewer = document.querySelector(".winner");
    	if(val == 1){
	    	if(winner == 1){
	    		//red wins
	    		tit.innerHTML = '<i class="fa-solid fa-circle"></i> Red Wins <i class="fa-solid fa-circle"></i>';
	    		tit.style.color = 'red';
	    		viewer.style.display = "flex";
	    	}else{
	    		if(winner == 2){
		    		//yellow wins
		    		tit.innerHTML = '<i class="fa-solid fa-circle"></i> Yellow Wins <i class="fa-solid fa-circle"></i>';
		    		tit.style.color = 'yellow';
		    		viewer.style.display = "flex";
	    		}else{
	    			//Draw
                    tit.innerHTML = '<i class="fa-solid fa-equals"></i> Draw <i class="fa-solid fa-equals"></i>';
                    tit.style.color = 'white';
                    viewer.style.display = "flex";
	    		}
	    	}
	    }else{
	    	viewer.style.display = "none";
            clear_();
	    }
    }

	function winner(){

		let board = [6][7];
		board = [
			[0, 0, 0, 0, 0, 0],
			[0, 0, 0, 0, 0, 0],
			[0, 0, 0, 0, 0, 0],
			[0, 0, 0, 0, 0, 0],
			[0, 0, 0, 0, 0, 0],
			[0, 0, 0, 0, 0, 0],
			[0, 0, 0, 0, 0, 0]
		];

		let count = 0;
		for (let i = 0; i < 7; i++) {
			const column = document.querySelectorAll('.column')[i];
			const places = column.querySelectorAll('.place');
		  	for (let j = 0; j < 6; j++) {
		    	board[i][j] = places[j].value;
		    	if (board[i][j] != 0) {
		    		count++;
		    	}
		  	}
		}

		const ROWS = 7;
		const COLS = 6;

		// Verificar linhas
		for (let row = 0; row < ROWS; row++) {
		    for (let col = 0; col < COLS - 3; col++) { // Até COLS - 3 para evitar ultrapassar os limites
		      if (board[row][col] == player &&
		          board[row][col + 1] == player &&
		          board[row][col + 2] == player &&
		          board[row][col + 3] == player) {
		        return true; // Encontrou 4 peças consecutivas
		      }
		    }
		}

		// Verificar colunas
		for (let col = 0; col < COLS; col++) {
		    for (let row = 0; row < ROWS - 3; row++) { // Até ROWS - 3 para evitar ultrapassar os limites
		      if (board[row][col] == player &&
		          board[row + 1][col] == player &&
		          board[row + 2][col] == player &&
		          board[row + 3][col] == player) {
		        return true; // Encontrou 4 peças consecutivas
		      }
		    }
		}

		// Verificar diagonais (crescente e decrescente)
		for (let row = 0; row < ROWS - 3; row++) {
		    for (let col = 0; col < COLS - 3; col++) {
		      // Diagonal crescente
		      if (board[row][col] == player &&
		          board[row + 1][col + 1] == player &&
		          board[row + 2][col + 2] == player &&
		          board[row + 3][col + 3] == player) {
		        return true; // Encontrou 4 peças consecutivas na diagonal crescente
		      }

		      // Diagonal decrescente
		      if (board[row + 3][col] == player &&
		          board[row + 2][col + 1] == player &&
		          board[row + 1][col + 2] == player &&
		          board[row][col + 3] == player) {
		        return true; // Encontrou 4 peças consecutivas na diagonal decrescente
		      }
		    }
		}

		if (count == 42){
			player = 0;
			return true;
		}

		return false;
	}

	function input(col){
		if(!winner()){
			const column = document.querySelectorAll('.column')[col];
			const places = column.querySelectorAll('.place');

			let val = Array(places.length).fill(null);
			var c = 0;

			// Percorre coluna selecionada pelo jogador
			for (let i = places.length - 1; i >= 0; i--) {
				const place = places[i];
				if(!place.value){
					if(player == 1){
						// Inserir moeda vermelha
						place.classList.add('red');
	                    place.value = 1;
	                }else{
	                	// Inserir moeda amarela
            			place.classList.add('yellow');
	                    place.value = 2;
	                }
	                // Adiciona indicação da posição de colocação da próxima moeda
	                places[i].classList.remove('next');
				    if (i - 1 >= 0) {
				        places[i - 1].classList.add('next');
				    }
	                break;
				}
			}
		}
		if(winner()){
	        show(player, 1); // Mostra tela de jogador vencedor (1 = mostrar)
		}else{
			// Alterna vez de jogador a jogar
			if(player == 1){
	            player = 2;
	        }else{
	        	player = 1;
	        }
		}
	}